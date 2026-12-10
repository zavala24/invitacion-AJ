import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import type { InvitacionConfig } from '../types/invitacion';
import { useRSVP } from '../hooks/useRSVP';

interface RSVPProps {
  general: InvitacionConfig['general'];
  tema: InvitacionConfig['tema'];
  isModal?: boolean;
  abierto?: boolean;
  onClose?: () => void;
}

const CelebracionBadgeIcono = ({ color }: { color: string }) => (
  <svg
    viewBox="0 0 64 64"
    className="w-11 h-11"
    fill="none"
    stroke={color}
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M14 48 L26 20 L42 36 Z" />
    <path d="M22 30 L32 40" />
    <path d="M31 18 L33 13 L35 18 L40 20 L35 22 L33 27 L31 22 L26 20 Z" />
    <circle cx="45" cy="18" r="2.2" />
    <circle cx="48" cy="28" r="1.6" />
    <path d="M40 12 L42 9" />
  </svg>
);

export const RSVPForm: React.FC<RSVPProps> = ({
  general,
  tema,
  isModal = false,
  abierto = true,
  onClose,
}) => {
  const doradoHex = '#b59867';
  const colorBoton = '#a69374';
  const colorTexto = tema?.text || '#3b3732';
  const fuenteElegante = `"${tema?.fuenteElegante || 'Cormorant Garamond'}", "Cormorant Garamond", "Playfair Display", Georgia, serif`;

  const {
    nombreTitular,
    setNombreTitular,
    apellidoPaterno,
    setApellidoPaterno,
    apellidoMaterno,
    setApellidoMaterno,
    asistencia,
    setAsistencia,
    pases,
    setPases,
    mesa,
    setMesa,
    mensaje,
    setMensaje,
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
  } = useRSVP('lia-xv', general?.fechaLimite);

  useEffect(() => {
    if (!isModal || !abierto) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isModal, abierto]);

  if (isModal && !abierto) return null;

  const contenidoFormulario = (
    <div
      className="relative w-full max-w-[360px] mx-auto rounded-3xl p-2.5 shadow-2xl select-none text-left max-h-[88dvh] overflow-y-auto"
      style={{
        backgroundColor: '#f6f3ea',
        fontFamily: fuenteElegante,
        color: colorTexto,
      }}
      onClick={(e) => e.stopPropagation()}
    >
      {/* BORDE DORADO INTERIOR DE LA TARJETA */}
      <div
        className="relative rounded-2xl border px-5 pt-6 pb-6 space-y-4"
        style={{ borderColor: `${doradoHex}aa` }}
      >
        {/* CÍRCULO SUPERIOR CON ÍCONO */}
        <div className="flex justify-center -mt-1">
          <div
            className="w-16 h-16 rounded-full flex items-center justify-center shadow-sm border"
            style={{
              backgroundColor: '#f6f3ea',
              borderColor: `${doradoHex}66`,
            }}
          >
            <CelebracionBadgeIcono color={doradoHex} />
          </div>
        </div>

        {/* BOTÓN CERRAR (X) INTEGRADO DENTRO DE LA TARJETA */}
        {isModal && onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar confirmación"
            className="absolute top-3 right-3 z-30 w-7 h-7 rounded-full flex items-center justify-center text-sm transition-colors hover:bg-[#b59867]/15 cursor-pointer"
            style={{ color: doradoHex }}
          >
            ✕
          </button>
        )}

        {/* TÍTULO EN CURSIVA */}
        <h3
          className="text-center text-2xl sm:text-[26px] italic font-normal leading-snug"
          style={{ color: doradoHex }}
        >
          ¿Asistes a la celebración?
        </h3>

        {/* BANNER AVISO FECHA LÍMITE */}
        {fechaLimiteTexto && !eventoExpirado && !enviado && (
          <div
            className="w-full p-2.5 rounded-xl bg-[#f7f4eb] border text-center text-xs leading-relaxed"
            style={{ borderColor: `${doradoHex}66` }}
          >
            <strong>Fecha límite:</strong> {fechaLimiteTexto}
          </div>
        )}

        {/* CASO 1: EVENTO EXPIRADO */}
        {eventoExpirado ? (
          <div
            className="w-full p-5 rounded-2xl bg-[#f7f4eb] border text-center space-y-2"
            style={{ borderColor: `${doradoHex}66` }}
          >
            <h4 className="text-lg font-medium" style={{ color: doradoHex }}>
              Plazo de Confirmación Concluido
            </h4>
            <p className="text-xs opacity-85 leading-relaxed">
              El periodo para confirmar o actualizar tu asistencia ha finalizado
              {fechaLimiteTexto ? ` el ${fechaLimiteTexto}` : ''}.
            </p>
          </div>
        ) : enviado ? (
          /* CASO 2: CONFIRMACIÓN GUARDADA / ACTUALIZADA */
          <div
            className="w-full p-5 rounded-2xl bg-[#f7f4eb] border text-center space-y-3"
            style={{ borderColor: `${doradoHex}66` }}
          >
            <h4 className="text-xl font-medium" style={{ color: doradoHex }}>
              ¡{confirmacionPrevia ? 'Registro Actualizado' : '¡Gracias por confirmar!'}
            </h4>
            <p className="text-xs opacity-85">
              Hemos guardado tus datos correctamente para la celebración de{' '}
              {general?.nombre || 'la festejada'}.
            </p>
            {isModal && onClose && (
              <button
                type="button"
                onClick={onClose}
                className="w-full py-2.5 rounded-xl text-sm text-[#f7f4eb] shadow-sm cursor-pointer"
                style={{ backgroundColor: colorBoton }}
              >
                Cerrar
              </button>
            )}
          </div>
        ) : (
          /* CASO 3: FORMULARIO ACTIVO */
          <div className="w-full space-y-4">
            {/* ASISTENCIA */}
            <div className="flex items-center justify-center gap-5 text-base">
              <button
                type="button"
                onClick={() => setAsistencia('si')}
                className="inline-flex items-center gap-2 cursor-pointer"
                style={{ color: doradoHex }}
              >
                <span
                  className="w-4 h-4 rounded-full border flex items-center justify-center"
                  style={{ borderColor: doradoHex }}
                >
                  {asistencia === 'si' && (
                    <span
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: doradoHex }}
                    />
                  )}
                </span>
                <span>¡Sí, confirmo!</span>
              </button>

              <button
                type="button"
                onClick={() => setAsistencia('no')}
                className="inline-flex items-center gap-2 cursor-pointer"
                style={{ color: doradoHex }}
              >
                <span
                  className="w-4 h-4 rounded-full border flex items-center justify-center"
                  style={{ borderColor: doradoHex }}
                >
                  {asistencia === 'no' && (
                    <span
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: doradoHex }}
                    />
                  )}
                </span>
                <span>No puedo 🙁</span>
              </button>
            </div>

            {/* PASO 1: NOMBRE(S), APELLIDO PATERNO Y MATERNO */}
            <div className="space-y-3">
              <div>
                <input
                  type="text"
                  disabled={busquedaRealizada}
                  placeholder="Nombre(s)"
                  value={nombreTitular}
                  onChange={(e) => setNombreTitular(e.target.value)}
                  className="w-full bg-transparent border-b py-2 px-1 text-sm text-center placeholder:italic focus:outline-none disabled:opacity-60"
                  style={{
                    borderColor: `${doradoHex}99`,
                    color: colorTexto,
                  }}
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  disabled={busquedaRealizada}
                  placeholder="Apellido Paterno"
                  value={apellidoPaterno}
                  onChange={(e) => setApellidoPaterno(e.target.value)}
                  className="w-full bg-transparent border-b py-2 px-1 text-sm text-center placeholder:italic focus:outline-none disabled:opacity-60"
                  style={{
                    borderColor: `${doradoHex}99`,
                    color: colorTexto,
                  }}
                />
                <input
                  type="text"
                  disabled={busquedaRealizada}
                  placeholder="Apellido Materno"
                  value={apellidoMaterno}
                  onChange={(e) => setApellidoMaterno(e.target.value)}
                  className="w-full bg-transparent border-b py-2 px-1 text-sm text-center placeholder:italic focus:outline-none disabled:opacity-60"
                  style={{
                    borderColor: `${doradoHex}99`,
                    color: colorTexto,
                  }}
                />
              </div>

              {!busquedaRealizada && (
                <button
                  type="button"
                  onClick={buscarInvitado}
                  disabled={buscando}
                  className="w-full py-2.5 px-4 rounded-xl text-xs uppercase tracking-wider text-[#f7f4eb] shadow-xs transition-transform active:scale-95 disabled:opacity-50 cursor-pointer"
                  style={{ backgroundColor: colorBoton }}
                >
                  {buscando ? 'Buscando invitación...' : 'Buscar mi invitación'}
                </button>
              )}
            </div>

            {/* MENSAJE DE ERROR */}
            {errorMsg && (
              <p className="text-xs text-center text-red-700 bg-red-50/90 py-2 px-3 rounded-xl border border-red-200">
                {errorMsg}
              </p>
            )}

            {/* PASO 2: FORMULARIO DETALLADO */}
            {busquedaRealizada && invitadoEncontrado && (
              <form onSubmit={submitConfirmacion} className="space-y-3.5 pt-1">
                <div
                  className="p-3 rounded-xl bg-[#f7f4eb] border text-center text-xs space-y-1"
                  style={{ borderColor: `${doradoHex}66` }}
                >
                  <p className="font-medium text-sm">
                    ¡Hola {invitadoEncontrado.nombre}!
                  </p>
                  <p className="opacity-85">
                    Tu invitación incluye un total de{' '}
                    <strong>{pasesMaximos} persona(s)</strong>.
                  </p>
                  {confirmacionPrevia && (
                    <p className="text-[11px] opacity-75 pt-1 border-t border-[#b59867]/30">
                      Ya habías registrado {confirmacionPrevia.pases_confirmados}{' '}
                      pase(s). Puedes actualizar tus datos.
                    </p>
                  )}
                </div>

                {asistencia === 'si' && (
                  <div className="space-y-3">
                    <div>
                      <label
                        className="block text-xs italic text-center mb-1"
                        style={{ color: doradoHex }}
                      >
                        Número de pases a confirmar
                      </label>
                      <select
                        value={pases}
                        onChange={(e) => setPases(e.target.value)}
                        className="w-full bg-transparent border-b py-2 px-1 text-sm text-center focus:outline-none cursor-pointer"
                        style={{ borderColor: `${doradoHex}99` }}
                      >
                        {Array.from({ length: pasesMaximos }, (_, i) => i + 1).map(
                          (num) => (
                            <option key={num} value={num}>
                              {num} {num === 1 ? 'Persona' : 'Personas'}
                            </option>
                          )
                        )}
                      </select>
                    </div>

                    {usaMesas && (
                      <input
                        type="text"
                        placeholder="Mesa asignada"
                        value={mesa}
                        onChange={(e) => setMesa(e.target.value)}
                        className="w-full bg-transparent border-b py-2 px-1 text-sm text-center placeholder:italic focus:outline-none"
                        style={{ borderColor: `${doradoHex}99` }}
                      />
                    )}

                    {personas.length > 0 && (
                      <div className="space-y-2.5 pt-1">
                        {personas.map((persona, index) => (
                          <div
                            key={index}
                            className="p-3 rounded-xl bg-[#f7f4eb] border space-y-2 text-xs"
                            style={{ borderColor: `${doradoHex}55` }}
                          >
                            <span
                              className="block text-center italic"
                              style={{ color: doradoHex }}
                            >
                              Acompañante {index + 1}
                            </span>
                            <input
                              type="text"
                              required
                              placeholder="Nombre(s)"
                              value={persona.nombre}
                              onChange={(e) =>
                                handleAcompanianteChange(
                                  index,
                                  'nombre',
                                  e.target.value
                                )
                              }
                              className="w-full bg-transparent border-b py-1.5 px-1 text-center placeholder:italic focus:outline-none"
                              style={{ borderColor: `${doradoHex}88` }}
                            />
                            <div className="grid grid-cols-2 gap-2">
                              <input
                                type="text"
                                required
                                placeholder="Apellido Paterno"
                                value={persona.apellidoPaterno}
                                onChange={(e) =>
                                  handleAcompanianteChange(
                                    index,
                                    'apellidoPaterno',
                                    e.target.value
                                  )
                                }
                                className="w-full bg-transparent border-b py-1.5 px-1 text-center placeholder:italic focus:outline-none"
                                style={{ borderColor: `${doradoHex}88` }}
                              />
                              <input
                                type="text"
                                placeholder="Apellido Materno"
                                value={persona.apellidoMaterno}
                                onChange={(e) =>
                                  handleAcompanianteChange(
                                    index,
                                    'apellidoMaterno',
                                    e.target.value
                                  )
                                }
                                className="w-full bg-transparent border-b py-1.5 px-1 text-center placeholder:italic focus:outline-none"
                                style={{ borderColor: `${doradoHex}88` }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                <div>
                  <textarea
                    rows={2}
                    placeholder="Ingrese algún dato importante. Ej: Soy vegetariano"
                    value={mensaje}
                    onChange={(e) => setMensaje(e.target.value)}
                    className="w-full bg-transparent border-b py-2 px-1 text-sm text-center placeholder:italic focus:outline-none resize-none"
                    style={{ borderColor: `${doradoHex}99` }}
                  />
                </div>

                <button
                  type="submit"
                  disabled={cargando}
                  className="w-full py-3 px-6 rounded-xl text-base font-normal text-[#f7f4eb] shadow-md transition-transform hover:scale-[1.01] active:scale-[0.98] disabled:opacity-50 cursor-pointer"
                  style={{ backgroundColor: colorBoton }}
                >
                  {cargando
                    ? 'Enviando...'
                    : confirmacionPrevia
                      ? 'Actualizar Asistencia'
                      : 'Enviar Asistencia'}
                </button>

                <button
                  type="button"
                  onClick={resetBusqueda}
                  className="w-full text-xs underline opacity-75 text-center cursor-pointer"
                >
                  ¿No eres {invitadoEncontrado.nombre}? Cambiar nombre
                </button>
              </form>
            )}

            {/* DATO IMPORTANTE Y BOTÓN CUANDO AÚN NO SE HA BUSCADO */}
            {!busquedaRealizada && (
              <>
                <div>
                  <textarea
                    rows={2}
                    placeholder="Ingrese algún dato importante. Ej: Soy vegetariano"
                    value={mensaje}
                    onChange={(e) => setMensaje(e.target.value)}
                    className="w-full bg-transparent border-b py-2 px-1 text-sm text-center placeholder:italic focus:outline-none resize-none"
                    style={{ borderColor: `${doradoHex}99` }}
                  />
                </div>

                <div className="pt-1">
                  <button
                    type="button"
                    onClick={buscarInvitado}
                    disabled={cargando || buscando}
                    className="w-full py-3 px-6 rounded-xl text-base font-normal text-[#f7f4eb] shadow-md transition-transform hover:scale-[1.01] active:scale-[0.98] disabled:opacity-50 cursor-pointer"
                    style={{ backgroundColor: colorBoton }}
                  >
                    Enviar Asistencia
                  </button>
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );

  if (isModal) {
    if (typeof document === 'undefined') return null;

    return createPortal(
      <div
        className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/65 backdrop-blur-xs overflow-y-auto"
        role="dialog"
        aria-modal="true"
        onClick={onClose}
      >
        <div className="my-auto w-full flex justify-center">
          {contenidoFormulario}
        </div>
      </div>,
      document.body
    );
  }

  return (
    <section className="relative w-full py-12 px-4 overflow-hidden select-none">
      {contenidoFormulario}
    </section>
  );
};