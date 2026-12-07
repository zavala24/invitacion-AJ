import { supabase } from '../lib/supabase';
import * as XLSX from 'xlsx';

export interface InvitadoLista {
  id: string;
  evento_id: string;
  nombre: string;
  apellido_paterno: string;
  apellido_materno?: string | null;
  pases_permitidos: number;
}

// Interfaz para el resultado de búsqueda que puede requerir apellido materno
export type ResultadoBusqueda = 
  | { status: 'encontrado'; invitado: InvitadoLista }
  | { status: 'requiere_apellido_materno' }
  | { status: 'no_encontrado' };

export interface Confirmacion {
  id?: string;
  evento_id: string;
  invitado_id: string;
  nombre_titular: string;
  apellido_paterno_titular: string;
  apellido_materno_titular?: string | null;
  asistira: boolean;
  pases_confirmados: number;
  mesa_asignada?: string | null;
  asistentes: Array<{
    nombre: string;
    apellido_paterno: string;
    apellido_materno?: string | null;
  }>;
  mensaje?: string | null;
}

export interface EventoConfig {
  id: string;
  usa_mesas: boolean;
  fecha_limite?: string | null;
}

export interface ReporteInvitado {
  id: string;
  nombre: string;
  apellido_paterno: string;
  apellido_materno?: string | null;
  pases_permitidos: number;
  confirmado: boolean;
  asistira?: boolean | null;
  pases_confirmados?: number;
  mesa_asignada?: string | null;
  mensaje?: string | null;
  asistentes?: Array<{
    nombre: string;
    apellido_paterno: string;
    apellido_materno?: string | null;
  }>;
}

export const rsvpService = {
  // Obtener la configuración del evento por slug
  async getEventoConfig(slug: string = 'lia-xv'): Promise<EventoConfig | null> {
    const { data, error } = await supabase
      .from('eventos')
      .select('id, usa_mesas')
      .eq('slug', slug)
      .single();

    if (error) {
      console.error('Error al obtener evento:', error);
      return null;
    }
    return data;
  },

  // Buscar a un invitado controlando homónimos mediante estados (sin errores en consola)
  async buscarInvitadoEnLista(
    eventoId: string,
    nombre: string,
    apellidoPaterno: string,
    apellidoMaterno?: string
  ): Promise<ResultadoBusqueda> {
    const { data: lista, error } = await supabase
      .from('invitados_lista')
      .select('*')
      .eq('evento_id', eventoId);

    if (error || !lista) {
      console.error('Error al buscar invitado:', error);
      return { status: 'no_encontrado' };
    }

    // Función auxiliar para quitar acentos, minúsculas y espacios
    const normalizar = (str: string) => 
      str ? str.normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim().toLowerCase() : "";

    const busquedaNombre = normalizar(nombre);
    const busquedaApellidoP = normalizar(apellidoPaterno);
    const busquedaApellidoM = apellidoMaterno ? normalizar(apellidoMaterno) : "";

    // 1. Filtrar coincidencias por nombre y apellido paterno (insensible a acentos)
    const coincidencias = lista.filter((inv) => {
      const dbNombre = normalizar(inv.nombre);
      const dbApellidoP = normalizar(inv.apellido_paterno);

      const coincideNombre = dbNombre.includes(busquedaNombre);
      const coincideApellidoP = dbApellidoP.includes(busquedaApellidoP);

      return coincideNombre && coincideApellidoP;
    });

    if (coincidencias.length === 0) {
      return { status: 'no_encontrado' };
    }

    // 2. Si hay 2 o más invitados iguales y NO se proporcionó apellido materno, retornamos el estado controlado
    if (coincidencias.length > 1 && !busquedaApellidoM) {
      return { status: 'requiere_apellido_materno' };
    }

    // 3. Si hay 1 solo resultado o ya se especificó el apellido materno, filtramos el exacto
    const encontrado = coincidencias.find((inv) => {
      const dbApellidoM = inv.apellido_materno ? normalizar(inv.apellido_materno) : "";
      if (busquedaApellidoM) {
        return dbApellidoM.includes(busquedaApellidoM);
      }
      return true;
    });

    if (!encontrado) {
      return { status: 'no_encontrado' };
    }

    return { status: 'encontrado', invitado: encontrado };
  },

  // Buscar si ya existe una confirmación previa
  async buscarConfirmacionPrevia(
    eventoId: string,
    invitadoId: string
  ): Promise<Confirmacion | null> {
    const { data } = await supabase
      .from('confirmaciones')
      .select('*')
      .eq('evento_id', eventoId)
      .eq('invitado_id', invitadoId)
      .maybeSingle();

    return data;
  },

  // Guardar o actualizar la respuesta de forma segura
  async guardarConfirmacion(confirmacion: Confirmacion): Promise<void> {
    const { id, evento_id, invitado_id, ...datosSinId } = confirmacion;

    const { data: existente, error: errBusqueda } = await supabase
      .from('confirmaciones')
      .select('id')
      .eq('evento_id', evento_id)
      .eq('invitado_id', invitado_id)
      .maybeSingle();

    if (errBusqueda) {
      console.error("Error al buscar confirmación existente:", errBusqueda);
      throw errBusqueda;
    }

    if (existente?.id) {
      const { error: errUpdate } = await supabase
        .from('confirmaciones')
        .update({
          ...datosSinId,
          evento_id,
          invitado_id,
        })
        .eq('id', existente.id);

      if (errUpdate) {
        console.error("Error al actualizar confirmación:", errUpdate);
        throw errUpdate;
      }
    } else {
      const { error: errInsert } = await supabase
        .from('confirmaciones')
        .insert([{
          ...datosSinId,
          evento_id,
          invitado_id,
        }]);

      if (errInsert) {
        console.error("Error al insertar confirmación:", errInsert);
        throw errInsert;
      }
    }
  },

  // Obtener el reporte completo de invitados y confirmaciones
  async getReporteInvitados(slug: string = 'lia-xv'): Promise<ReporteInvitado[]> {
    const { data: evento, error: errEvento } = await supabase
      .from('eventos')
      .select('id')
      .eq('slug', slug)
      .single();

    if (errEvento || !evento) {
      console.error('No se encontró el evento para el slug:', slug, errEvento);
      return [];
    }

    const { data: lista, error: errLista } = await supabase
      .from('invitados_lista')
      .select('*')
      .eq('evento_id', evento.id)
      .order('apellido_paterno', { ascending: true });

    if (errLista || !lista) {
      console.error('Error al cargar lista de invitados:', errLista);
      return [];
    }

    const { data: confirmaciones } = await supabase
      .from('confirmaciones')
      .select('*')
      .eq('evento_id', evento.id);

    const mapConfirmaciones = new Map(
      (confirmaciones || []).map((c) => [c.invitado_id, c])
    );

    return lista.map((inv) => {
      const conf = mapConfirmaciones.get(inv.id);
      return {
        id: inv.id,
        nombre: inv.nombre,
        apellido_paterno: inv.apellido_paterno,
        apellido_materno: inv.apellido_materno,
        pases_permitidos: inv.pases_permitidos,
        confirmado: !!conf,
        asistira: conf ? conf.asistira : null,
        pases_confirmados: conf ? conf.pases_confirmados : 0,
        mesa_asignada: conf?.mesa_asignada,
        mensaje: conf?.mensaje,
        asistentes: conf?.asistentes || [],
      };
    });
  },

  // Obtener y exportar la lista de confirmados lista para Excel
  async exportarConfirmadosExcel(slug: string): Promise<void> {
    try {
      const reporte = await this.getReporteInvitados(slug);
      
      const confirmados = reporte.filter((item) => item.confirmado && item.asistira === true);

      if (confirmados.length === 0) {
        alert("No hay confirmaciones de asistencia registradas todavía.");
        return;
      }

      const filasExcel: any[] = [];

      confirmados.forEach((c) => {
        filasExcel.push({
          "Nombre": c.nombre || '',
          "Apellido Paterno": c.apellido_paterno || '',
          "Apellido Materno": c.apellido_materno || ''
        });

        if (Array.isArray(c.asistentes) && c.asistentes.length > 0) {
          c.asistentes.forEach((a) => {
            filasExcel.push({
              "Nombre": a.nombre || '',
              "Apellido Paterno": a.apellido_paterno || '',
              "Apellido Materno": a.apellido_materno || ''
            });
          });
        }
      });

      const hojaTrabajo = XLSX.utils.json_to_sheet(filasExcel);
      const libroTrabajo = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(libroTrabajo, hojaTrabajo, "Lista General");

      XLSX.writeFile(libroTrabajo, `lista_general_invitados_${slug}.xlsx`);
    } catch (err) {
      console.error("Error al exportar los confirmados a Excel:", err);
      alert("No se pudo generar el archivo Excel.");
    }
  },
};