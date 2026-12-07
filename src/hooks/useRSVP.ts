import { useState, useEffect } from 'react';
import { rsvpService, type InvitadoLista, type Confirmacion } from '../services/rsvpService';

export interface PersonaAcompaniante {
  nombre: string;
  apellidoPaterno: string;
  apellidoMaterno: string;
}

export const useRSVP = (eventSlug: string = 'lia-xv', fechaLimiteConfig?: string) => {
  // Datos del titular
  const [nombreTitular, setNombreTitular] = useState('');
  const [apellidoPaterno, setApellidoPaterno] = useState('');
  const [apellidoMaterno, setApellidoMaterno] = useState('');

  // Configuración de evento
  const [eventoId, setEventoId] = useState<string | null>(null);
  const [usaMesas, setUsaMesas] = useState(false);

  // Control de Fecha Límite desde Config
  const [fechaLimiteTexto, setFechaLimiteTexto] = useState<string | null>(null);
  const [eventoExpirado, setEventoExpirado] = useState(false);

  // Invitado y confirmaciones
  const [invitadoEncontrado, setInvitadoEncontrado] = useState<InvitadoLista | null>(null);
  const [confirmacionPrevia, setConfirmacionPrevia] = useState<Confirmacion | null>(null);
  const [pasesMaximos, setPasesMaximos] = useState(1);
  const [busquedaRealizada, setBusquedaRealizada] = useState(false);

  // Campos de confirmación
  const [asistencia, setAsistencia] = useState<'si' | 'no'>('si');
  const [pases, setPases] = useState('1');
  const [mesa, setMesa] = useState('');
  const [mensaje, setMensaje] = useState('');
  const [personas, setPersonas] = useState<PersonaAcompaniante[]>([]);

  // Control UI
  const [buscando, setBuscando] = useState(false);
  const [cargando, setCargando] = useState(false);
  const [enviado, setEnviado] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Evaluate fecha límite from config
  useEffect(() => {
    if (fechaLimiteConfig) {
      const limite = new Date(fechaLimiteConfig);
      if (!isNaN(limite.getTime())) {
        const textoFormateado = limite.toLocaleDateString('es-ES', {
          day: 'numeric',
          month: 'long',
          year: 'numeric',
        });
        setFechaLimiteTexto(textoFormateado);

        if (new Date() > limite) {
          setEventoExpirado(true);
        }
      }
    }
  }, [fechaLimiteConfig]);

  // Cargar ID del evento y usa_mesas desde Supabase
  useEffect(() => {
    const initEvento = async () => {
      try {
        const evento = await rsvpService.getEventoConfig(eventSlug);
        if (evento) {
          setEventoId(evento.id);
          setUsaMesas(evento.usa_mesas);
        }
      } catch (err) {
        console.error("Error al inicializar el evento:", err);
      }
    };
    initEvento();
  }, [eventSlug]);

  // Sincronizar campos de acompañantes
  useEffect(() => {
    const numPases = parseInt(pases, 10);
    const numAcompaniantes = numPases > 1 ? numPases - 1 : 0;

    setPersonas((prev) => {
      const actualizadas = [...prev];
      if (actualizadas.length < numAcompaniantes) {
        for (let i = actualizadas.length; i < numAcompaniantes; i++) {
          actualizadas.push({ nombre: '', apellidoPaterno: '', apellidoMaterno: '' });
        }
      } else if (actualizadas.length > numAcompaniantes) {
        actualizadas.length = numAcompaniantes;
      }
      return actualizadas;
    });
  }, [pases]);

  const buscarInvitado = async () => {
    if (eventoExpirado) {
      setErrorMsg('El plazo para confirmar o modificar asistencia ha finalizado.');
      return;
    }

    if (!nombreTitular.trim() || !apellidoPaterno.trim()) {
      setErrorMsg('Por favor ingresa tu Nombre y Apellido Paterno.');
      return;
    }

    if (!eventoId) {
      setErrorMsg('No se pudo establecer conexión con el evento.');
      return;
    }

    setBuscando(true);
    setErrorMsg(null);

    try {
      // Llamamos al servicio actualizado que maneja los estados de homónimos
      const resultado = await rsvpService.buscarInvitadoEnLista(
        eventoId,
        nombreTitular,
        apellidoPaterno,
        apellidoMaterno
      );

      // 1. Si hay registros duplicados y falta el apellido materno
      if (resultado.status === 'requiere_apellido_materno') {
        setErrorMsg('Por favor, ingresa tu apellido materno');
        setBusquedaRealizada(false);
        setInvitadoEncontrado(null);
        return;
      }

      // 2. Si no se encontró el invitado
      if (resultado.status === 'no_encontrado') {
        setErrorMsg('No encontramos tu nombre en la lista oficial. Verifica tus datos o contáctanos.');
        setBusquedaRealizada(false);
        setInvitadoEncontrado(null);
        return;
      }

      // 3. Si se encontró correctamente al invitado único o con apellido materno
      const invitado = resultado.invitado;
      setInvitadoEncontrado(invitado);
      setPasesMaximos(invitado.pases_permitidos);

      const respuestaExistente = await rsvpService.buscarConfirmacionPrevia(eventoId, invitado.id);

      if (respuestaExistente) {
        setConfirmacionPrevia(respuestaExistente);
        setAsistencia(respuestaExistente.asistira ? 'si' : 'no');
        setPases(respuestaExistente.pases_confirmados ? respuestaExistente.pases_confirmados.toString() : '1');
        setMesa(respuestaExistente.mesa_asignada || '');
        setMensaje(respuestaExistente.mensaje || '');

        if (Array.isArray(respuestaExistente.asistentes)) {
          setPersonas(
            respuestaExistente.asistentes.map((a) => ({
              nombre: a.nombre || '',
              apellidoPaterno: a.apellido_paterno || '',
              apellidoMaterno: a.apellido_materno || '',
            }))
          );
        }
      } else {
        setConfirmacionPrevia(null);
        setPases('1');
      }

      setBusquedaRealizada(true);
    } catch (err: any) {
      console.error(err);
      // Mensaje amigable para cuando el servidor esté pausado o ocurra un fallo de red
      setErrorMsg(
        'El servidor se está reactivando debido a la inactividad. ' +
        'Por favor, vuelve a intentar en unos 5 minutos más.'
      );
    } finally {
      setBuscando(false);
    }
  };

  const handleAcompanianteChange = (index: number, field: keyof PersonaAcompaniante, value: string) => {
    setPersonas((prev) => {
      const actualizadas = [...prev];
      actualizadas[index] = { ...actualizadas[index], [field]: value };
      return actualizadas;
    });
  };

const resetBusqueda = () => {
    // 1. Limpiar los inputs de texto del titular
    setNombreTitular('');
    setApellidoPaterno('');
    setApellidoMaterno('');

    // 2. Restablecer estados de control de búsqueda y validación
    setBusquedaRealizada(false);
    setInvitadoEncontrado(null);
    setConfirmacionPrevia(null);
    setErrorMsg(null);

    // 3. Reiniciar los valores del formulario a su estado por defecto
    setAsistencia('si');
    setPases('1');
    setMesa('');
    setMensaje('');
    setPersonas([]);
  };

  const submitConfirmacion = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!busquedaRealizada || !invitadoEncontrado || !eventoId) return;

    if (eventoExpirado) {
      setErrorMsg('El plazo para guardar o modificar tu confirmación ha vencido.');
      return;
    }

    setCargando(true);
    setErrorMsg(null);

    try {
      const listaAcompaniantes = asistencia === 'si'
        ? personas.map((p) => ({
            nombre: p.nombre.trim(),
            apellido_paterno: p.apellidoPaterno.trim(),
            apellido_materno: p.apellidoMaterno.trim() || null,
          }))
        : [];

      const payload: Confirmacion = {
        id: confirmacionPrevia?.id,
        evento_id: eventoId,
        invitado_id: invitadoEncontrado.id,
        nombre_titular: nombreTitular.trim(),
        apellido_paterno_titular: apellidoPaterno.trim(),
        apellido_materno_titular: apellidoMaterno.trim() || null,
        asistira: asistencia === 'si',
        pases_confirmados: asistencia === 'si' ? parseInt(pases, 10) : 0,
        mesa_asignada: (usaMesas && mesa.trim()) ? mesa.trim() : null,
        asistentes: listaAcompaniantes,
        mensaje: mensaje.trim() || null,
      };

      await rsvpService.guardarConfirmacion(payload);
      setEnviado(true);
    } catch (err: any) {
      console.error(err);
      setErrorMsg(
        'El servidor se está reactivando debido a la inactividad. ' +
        'Por favor, vuelve a intentar en unos 5 minutos más.'
      );
    } finally {
      setCargando(false);
    }
  };

  return {
    nombreTitular, setNombreTitular,
    apellidoPaterno, setApellidoPaterno,
    apellidoMaterno, setApellidoMaterno,
    asistencia, setAsistencia,
    pases, setPases,
    mesa, setMesa,
    mensaje, setMensaje,
    personas,
    handleAcompanianteChange,
    usaMesas,
    fechaLimiteTexto,
    eventoExpirado,
    invitadoEncontrado,
    confirmacionPrevia,
    pasesMaximos,
    busquedaRealizada,
    buscando,
    cargando,
    enviado,
    errorMsg,
    buscarInvitado,
    submitConfirmacion,
    resetBusqueda,
    eventoId,
  };
};