import React, { useState, useEffect } from 'react';
import { rsvpService, type ReporteInvitado } from '../services/rsvpService';
import type { InvitacionConfig } from '../types/invitacion';

interface AdminDashboardProps {
  config?: InvitacionConfig;
  tema?: any;
  passwordCorrecta?: string;
  slug: string;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  config,
  passwordCorrecta,
  slug
}) => {
  const azulMarino = config?.tema?.primary || '#31496a';

  // Auth local
  const [passwordInput, setPasswordInput] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authError, setAuthError] = useState(false);

  // Datos y filtros
  const [reporte, setReporte] = useState<ReporteInvitado[]>([]);
  const [cargando, setCargando] = useState(false);
  const [busqueda, setBusqueda] = useState('');
  const [filtroEstado, setFiltroEstado] = useState<
    'todos' | 'confirmados' | 'pendientes'
  >('todos');

  // Paginación
  const [paginaActual, setPaginaActual] = useState(1);
  const [registrosPorPagina, setRegistrosPorPagina] = useState<number>(10);

  // Cargar datos al autenticarse
  useEffect(() => {
    if (isAuthenticated) {
      cargarDatos();
    }
  }, [isAuthenticated]);

  // Reiniciar página al cambiar búsqueda o filtros
  useEffect(() => {
    setPaginaActual(1);
  }, [busqueda, filtroEstado]);

  const cargarDatos = async () => {
    if (!slug) return;

    setCargando(true);

    try {
      const datos = await rsvpService.getReporteInvitados(slug);
      setReporte(datos);
    } catch (err) {
      console.error('Error al cargar reporte:', err);
    } finally {
      setCargando(false);
    }
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();

    if (passwordInput === passwordCorrecta) {
      setIsAuthenticated(true);
      setAuthError(false);
    } else {
      setAuthError(true);
    }
  };

  // Normalizar texto:
  // - Eliminar acentos
  // - Convertir a minúsculas
  // - Eliminar espacios innecesarios
  const normalizarTexto = (texto: string) => {
    return texto
      ? texto
          .normalize('NFD')
          .replace(/[\u0300-\u036f]/g, '')
          .toLowerCase()
          .trim()
          .replace(/\s+/g, ' ')
      : '';
  };

  // Separar búsqueda en palabras individuales
  const palabrasBusqueda = normalizarTexto(busqueda)
    .split(' ')
    .filter(Boolean);

  // Verificar que todas las palabras estén presentes
  // sin importar el orden
  const coincideBusquedaTexto = (texto: string) => {
    const textoNormalizado = normalizarTexto(texto);

    return palabrasBusqueda.every((palabra) =>
      textoNormalizado.includes(palabra)
    );
  };

  // Resaltar cada palabra buscada
  const resaltarTexto = (texto: string, termino: string) => {
    const palabras = normalizarTexto(termino)
      .split(' ')
      .filter(Boolean);

    if (palabras.length === 0) return texto;

    const patron = palabras
      .map((palabra) =>
        palabra.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
      )
      .join('|');

    const regex = new RegExp(`(${patron})`, 'gi');

    const partes = texto.split(regex);

    return (
      <>
        {partes.map((parte, i) => {
          const coincide = palabras.some(
            (palabra) => normalizarTexto(parte) === palabra
          );

          return coincide ? (
            <mark
              key={i}
              style={{
                backgroundColor: '#fef08a',
                padding: '0 2px',
                borderRadius: '2px'
              }}
            >
              {parte}
            </mark>
          ) : (
            parte
          );
        })}
      </>
    );
  };

  // Estadísticas
  const totalInvitadosTitulares = reporte.length;

  const totalPasesEmitidos = reporte.reduce(
    (acc, r) => acc + r.pases_permitidos,
    0
  );

  const totalConfirmadosCount = reporte.filter(
    (r) => r.confirmado && r.asistira
  ).length;

  const totalPasesConfirmados = reporte.reduce(
    (acc, r) =>
      acc + (r.asistira ? r.pases_confirmados || 0 : 0),
    0
  );

  const totalPendientesCount = reporte.filter(
    (r) => !r.confirmado
  ).length;

  // Filtrado de invitados y acompañantes
  const invitadosFiltrados = reporte.filter((inv) => {
    // Nombre completo del titular
    const nombreTitular = `${inv.nombre} ${inv.apellido_paterno} ${
      inv.apellido_materno || ''
    }`;

    const coincideTitular =
      palabrasBusqueda.length === 0 ||
      coincideBusquedaTexto(nombreTitular);

    // Buscar también entre acompañantes
    const coincideAcompanante =
      Array.isArray(inv.asistentes) &&
      inv.asistentes.some((acompanante) => {
        const nombreAcomp = `${acompanante.nombre} ${
          acompanante.apellido_paterno
        } ${acompanante.apellido_materno || ''}`;

        return coincideBusquedaTexto(nombreAcomp);
      });

    const coincideBusqueda =
      coincideTitular || coincideAcompanante;

    if (!coincideBusqueda) return false;

    // Filtros de estado
    if (filtroEstado === 'confirmados') {
      return inv.confirmado && inv.asistira;
    }

    if (filtroEstado === 'pendientes') {
      return !inv.confirmado;
    }

    return true;
  });

  // Paginación
  const totalPaginas =
    Math.ceil(invitadosFiltrados.length / registrosPorPagina) || 1;

  const indiceInicio = (paginaActual - 1) * registrosPorPagina;

  const invitadosPaginados = invitadosFiltrados.slice(
    indiceInicio,
    indiceInicio + registrosPorPagina
  );

  // SI NO SE HA AUTENTICADO
  if (!isAuthenticated) {
    return (
      <div className="min-h-[400px] flex items-center justify-center p-4">
        <form
          onSubmit={handleLogin}
          className="w-full max-w-sm bg-white p-6 rounded-2xl border shadow-lg space-y-4 text-center"
        >
          <div className="w-12 h-12 rounded-full mx-auto flex items-center justify-center bg-slate-100 text-slate-700">
            🔒
          </div>

          <h2
            className="font-heading text-lg font-bold"
            style={{ color: azulMarino }}
          >
            Panel Privado de Invitados
          </h2>

          <p className="text-xs text-slate-500">
            Ingresa la contraseña proporcionada para ver la lista y confirmaciones.
          </p>

          <input
            type="password"
            placeholder="Contraseña"
            value={passwordInput}
            onChange={(e) => setPasswordInput(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border text-sm text-center focus:outline-none focus:ring-2"
          />

          {authError && (
            <p className="text-xs text-red-600 font-medium">
              Contraseña incorrecta. Intenta nuevamente.
            </p>
          )}

          <button
            type="submit"
            className="w-full py-3 rounded-xl text-white font-bold text-xs uppercase tracking-wider shadow-md"
            style={{ backgroundColor: azulMarino }}
          >
            Ingresar al Panel
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto p-4 sm:p-6 space-y-6 select-none">

      {/* ENCABEZADO Y REFRESCAR */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b pb-4">
        <div>
          <h1
            className="text-2xl font-bold"
            style={{ color: azulMarino }}
          >
            Control de Invitados
          </h1>

          <p className="text-xs text-slate-500">
            Resumen y detalles en tiempo real
          </p>
        </div>

        <button
          onClick={cargarDatos}
          disabled={cargando}
          className="px-4 py-2 rounded-xl text-xs font-bold text-white shadow-sm self-start sm:self-auto cursor-pointer disabled:opacity-50"
          style={{ backgroundColor: azulMarino }}
        >
          {cargando ? 'Cargando...' : '🔄 Actualizar Lista'}
        </button>
      </div>

      {/* TARJETAS DE ESTADÍSTICAS */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">

        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-center">
          <p className="text-3xl font-bold text-emerald-800">
            {totalPasesConfirmados}
          </p>
          <p className="text-xs font-semibold text-emerald-700 uppercase pt-1">
            Asistentes Confirmados
          </p>
          <span className="text-[11px] text-emerald-600 block">
            ({totalConfirmadosCount} respuestas)
          </span>
        </div>

        <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-center">
          <p className="text-3xl font-bold text-amber-800">
            {totalPendientesCount}
          </p>
          <p className="text-xs font-semibold text-amber-700 uppercase pt-1">
            Sin Responder (Pendientes)
          </p>
          <span className="text-[11px] text-amber-600 block">
            Aún no confirman
          </span>
        </div>

        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-center">
          <p className="text-3xl font-bold text-slate-800">
            {totalPasesEmitidos}
          </p>
          <p className="text-xs font-semibold text-slate-700 uppercase pt-1">
            Total Pases Emitidos
          </p>
          <span className="text-[11px] text-slate-500 block">
            {totalInvitadosTitulares} titulares en lista
          </span>
        </div>

      </div>

      {/* BÚSQUEDA Y FILTROS */}
      <div className="flex flex-col sm:flex-row gap-3 items-center justify-between pt-2">

        {/* INPUT DE BÚSQUEDA CON BOTÓN DE LIMPIAR (X) */}
        <div className="relative w-full sm:w-72">
          <input
            type="text"
            placeholder="Buscar invitado o acompañante..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            className="w-full px-4 py-2.5 pr-9 rounded-xl border text-xs focus:outline-none focus:ring-1"
          />
          {busqueda && (
            <button
              onClick={() => setBusqueda('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 w-5 h-5 flex items-center justify-center rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 text-xs font-bold transition-colors cursor-pointer"
              title="Limpiar búsqueda"
            >
              ✕
            </button>
          )}
        </div>

        <div className="flex gap-1 bg-slate-100 p-1 rounded-xl text-xs w-full sm:w-auto">
          {(['todos', 'confirmados', 'pendientes'] as const).map(
            (estado) => (
              <button
                key={estado}
                onClick={() => setFiltroEstado(estado)}
                className={`flex-1 sm:flex-none px-4 py-1.5 rounded-lg font-semibold capitalize transition-all cursor-pointer ${
                  filtroEstado === estado
                    ? 'bg-white shadow-xs text-slate-900'
                    : 'text-slate-500'
                }`}
              >
                {estado}
              </button>
            )
          )}
        </div>
      </div>

      {/* SELECTOR DE REGISTROS POR PÁGINA */}
      <div className="flex justify-between items-center text-xs text-slate-500 px-1">

        <div>
          Mostrando{' '}
          <span className="font-bold text-slate-700">
            {invitadosFiltrados.length > 0 ? indiceInicio + 1 : 0}
          </span>{' '}
          a{' '}
          <span className="font-bold text-slate-700">
            {Math.min(
              indiceInicio + registrosPorPagina,
              invitadosFiltrados.length
            )}
          </span>{' '}
          de{' '}
          <span className="font-bold text-slate-700">
            {invitadosFiltrados.length}
          </span>{' '}
          resultados
        </div>

        <div className="flex items-center gap-2">
          <span>Mostrar:</span>

          <select
            value={registrosPorPagina}
            onChange={(e) => {
              setRegistrosPorPagina(Number(e.target.value));
              setPaginaActual(1);
            }}
            className="px-2.5 py-1.5 rounded-lg border bg-white font-semibold text-slate-700 focus:outline-none"
          >
            <option value={5}>5</option>
            <option value={10}>10</option>
            <option value={20}>20</option>
            <option value={50}>50</option>
            <option value={100}>100</option>
            <option value={200}>200</option>
          </select>
        </div>
      </div>

      {/* TABLA DE INVITADOS */}
      <div className="bg-white border rounded-2xl shadow-xs overflow-x-auto">

        <table className="w-full text-left text-xs text-slate-700">

          <thead className="bg-slate-50 border-b text-slate-500 uppercase tracking-wider font-semibold">
            <tr>
              <th className="p-3.5">Invitado Titular</th>
              <th className="p-3.5 text-center">Pases Perm.</th>
              <th className="p-3.5 text-center">Estado</th>
              <th className="p-3.5 text-center">Conf. Pases</th>
              <th className="p-3.5">Acompañantes / Detalle</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">

            {invitadosPaginados.length === 0 ? (
              <tr>
                <td colSpan={5} className="p-8 text-center text-slate-400">
                  {cargando
                    ? 'Cargando lista de invitados...'
                    : 'No se encontraron invitados en la lista.'}
                </td>
              </tr>
            ) : (
              invitadosPaginados.map((inv) => {

                const nombreCompletoTitular = `${inv.nombre} ${
                  inv.apellido_paterno
                } ${inv.apellido_materno || ''}`;

                return (
                  <tr
                    key={inv.id}
                    className="hover:bg-slate-50/80 transition-colors"
                  >

                    <td className="p-3.5 font-bold text-slate-900">
                      {resaltarTexto(nombreCompletoTitular, busqueda)}
                    </td>

                    <td className="p-3.5 text-center font-semibold text-slate-600">
                      {inv.pases_permitidos}
                    </td>

                    <td className="p-3.5 text-center">
                      {!inv.confirmado ? (
                        <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-amber-100 text-amber-800">
                          Pendiente
                        </span>
                      ) : (
                        <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">
                          Confirmado
                        </span>
                      )}
                    </td>

                    <td className="p-3.5 text-center font-bold">
                      {inv.asistira ? inv.pases_confirmados : 0}
                    </td>

                    <td className="p-3.5">

                      {inv.asistentes && inv.asistentes.length > 0 ? (
                        <div className="space-y-0.5">

                          <span className="text-[10px] font-bold text-slate-400 uppercase block">
                            Acompañantes ({inv.asistentes.length}):
                          </span>

                          <ul className="text-[11px] text-slate-600 list-disc list-inside">

                            {inv.asistentes.map((ac, idx) => {

                              const nombreCompletoAcomp = `${ac.nombre} ${
                                ac.apellido_paterno
                              } ${ac.apellido_materno || ''}`;

                              return (
                                <li key={idx}>
                                  {resaltarTexto(
                                    nombreCompletoAcomp,
                                    busqueda
                                  )}
                                </li>
                              );
                            })}

                          </ul>
                        </div>
                      ) : (
                        <span className="text-slate-400 italic text-[11px]">
                          Sin acompañantes extra
                        </span>
                      )}

                      {inv.mensaje && (
                        <p className="text-[10px] text-amber-700 bg-amber-50 p-1.5 rounded-md mt-1 italic border border-amber-200/60">
                          "{inv.mensaje}"
                        </p>
                      )}

                    </td>
                  </tr>
                );
              })
            )}

          </tbody>
        </table>
      </div>

      {/* CONTROLES DE PAGINACIÓN */}
      {totalPaginas > 1 && (
        <div className="flex items-center justify-between pt-2">

          <button
            onClick={() =>
              setPaginaActual((prev) => Math.max(prev - 1, 1))
            }
            disabled={paginaActual === 1}
            className="px-4 py-2 rounded-xl border text-xs font-semibold bg-white text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer shadow-xs"
          >
            ← Anterior
          </button>

          <span className="text-xs text-slate-600 font-medium">
            Página{' '}
            <strong className="text-slate-900">
              {paginaActual}
            </strong>{' '}
            de{' '}
            <strong className="text-slate-900">
              {totalPaginas}
            </strong>
          </span>

          <button
            onClick={() =>
              setPaginaActual((prev) =>
                Math.min(prev + 1, totalPaginas)
              )
            }
            disabled={paginaActual === totalPaginas}
            className="px-4 py-2 rounded-xl border text-xs font-semibold bg-white text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer shadow-xs"
          >
            Siguiente →
          </button>

        </div>
      )}

    </div>
  );
};