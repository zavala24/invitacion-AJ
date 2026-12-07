import React from 'react';
import type { InvitacionConfig } from '../types/invitacion';
import { useRSVP } from '../hooks/useRSVP';

interface RSVPProps {
  general: InvitacionConfig['general'];
  tema: InvitacionConfig['tema'];
}

export const RSVPForm: React.FC<RSVPProps> = ({ general, tema }) => {
  const doradoHex = '#d9a362';
  const azulMarino = tema.primary || '#31496a';

  const {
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
  } = useRSVP('lia-xv', general?.fechaLimite);

  return (
    <section className="relative w-full text-center py-12 px-4 my-2 overflow-hidden select-none">
      <style>
        {`@import url('https://fonts.googleapis.com/css2?family=Alex+Brush&display=swap');`}
      </style>

      {tema.fondoUrl && (
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-95 pointer-events-none -z-10"
          style={{ backgroundImage: `url("${tema.fondoUrl}")` }}
        />
      )}

      <div className="relative z-10 flex flex-col items-center space-y-4 max-w-sm mx-auto">
        
        {/* ÍCONO */}
        <div 
          className="w-16 h-16 rounded-full flex items-center justify-center border-2 shadow-sm bg-white/80 backdrop-blur-sm transition-transform duration-300 hover:scale-105"
          style={{ borderColor: doradoHex, color: azulMarino }}
        >
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
        </div>

        {/* ENCABEZADO */}
        <div className="flex items-center justify-center gap-3 w-full my-1">
          <span className="h-[1px] w-10 sm:w-14" style={{ backgroundColor: `${doradoHex}88` }}></span>
          <h2 
            className="font-heading text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase"
            style={{ color: azulMarino }}
          >
            Confirmación de Asistencia
          </h2>
          <span className="h-[1px] w-10 sm:w-14" style={{ backgroundColor: `${doradoHex}88` }}></span>
        </div>

        {/* BANNER AVISO FECHA LÍMITE */}
        {fechaLimiteTexto && !eventoExpirado && !enviado && (
          <div 
            className="w-full p-3 rounded-xl bg-amber-50/90 border flex items-center gap-2.5 text-left shadow-xs my-1"
            style={{ borderColor: `${doradoHex}66` }}
          >
            <svg className="w-5 h-5 flex-shrink-0 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p className="text-[11px] text-amber-900 leading-tight">
              <strong className="font-semibold">Fecha límite de confirmación:</strong>{' '}
              <span>{fechaLimiteTexto}</span>. Después de esta fecha el sistema no permitirá nuevos registros o modificaciones.
            </p>
          </div>
        )}

        {/* MENSAJE DE "TRAE TU BEBIDA" */}
        {!eventoExpirado && !enviado && (
                  <div 
                    className="w-full p-3.5 rounded-2xl bg-amber-50/95 border text-center space-y-1 shadow-xs my-1"
                    style={{ borderColor: `${doradoHex}88` }}
                  >
                    <p className="text-[11px] sm:text-xs font-semibold leading-relaxed" style={{ color: azulMarino }}>
                      🍾 ¡No olvides traer tu bebida favorita para brindar y disfrutar! 🥂
                    </p>
                  </div>
                )}

        {/* CASO 1: EVENTO EXPIRADO */}
        {eventoExpirado ? (
          <div className="w-full p-6 rounded-2xl bg-white/80 backdrop-blur-sm border shadow-sm space-y-2 my-2 text-center" style={{ borderColor: `${doradoHex}66` }}>
            <svg className="w-10 h-10 mx-auto text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <h3 className="font-heading text-base font-bold" style={{ color: azulMarino }}>
              Plazo de Confirmación Concluido
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              El periodo para confirmar o actualizar tu asistencia ha finalizado{fechaLimiteTexto ? ` el ${fechaLimiteTexto}` : ''}. Si necesitas hacer un cambio urgente, ponte en contacto con los organizadores.
            </p>
          </div>
        ) : enviado ? (
          /* CASO 2: CONFIRMACIÓN GUARDADA / ACTUALIZADA */
          <div 
            className="w-full p-6 rounded-2xl bg-white/80 backdrop-blur-sm border shadow-sm space-y-2 my-4 text-center"
            style={{ borderColor: `${doradoHex}66` }}
          >
            <svg className="w-12 h-12 mx-auto text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <h3 className="font-heading text-lg font-bold" style={{ color: azulMarino }}>
              ¡{confirmacionPrevia ? 'Registro Actualizado' : 'Muchas Gracias'}!
            </h3>
            <p className="text-xs text-slate-600">
              Hemos guardado tus datos correctamente para la celebración de {general?.nombre || 'la festejada'}.
            </p>
          </div>
        ) : (
          /* CASO 3: FORMULARIO ACTIVO */
          <div className="w-full text-left space-y-4 pt-2">
            
            {/* PASO 1: BÚSQUEDA DE INVITADO */}
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-bold tracking-wide uppercase mb-1" style={{ color: azulMarino }}>
                  Nombre *
                </label>
                <input
                  type="text"
                  disabled={busquedaRealizada}
                  placeholder="Ej. María"
                  value={nombreTitular}
                  onChange={(e) => setNombreTitular(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border bg-white/70 backdrop-blur-sm text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 transition-all shadow-sm disabled:opacity-60"
                  style={{ borderColor: `${azulMarino}35` }}
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-xs font-bold tracking-wide uppercase mb-1" style={{ color: azulMarino }}>
                    Apellido Paterno *
                  </label>
                  <input
                    type="text"
                    disabled={busquedaRealizada}
                    placeholder="Ej. Rodríguez"
                    value={apellidoPaterno}
                    onChange={(e) => setApellidoPaterno(e.target.value)}
                    className="w-full px-3 py-3 rounded-xl border bg-white/70 backdrop-blur-sm text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 transition-all shadow-sm disabled:opacity-60"
                    style={{ borderColor: `${azulMarino}35` }}
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold tracking-wide uppercase mb-1" style={{ color: azulMarino }}>
                    Apellido Materno
                  </label>
                  <input
                    type="text"
                    disabled={busquedaRealizada}
                    placeholder="Ej. Pérez"
                    value={apellidoMaterno}
                    onChange={(e) => setApellidoMaterno(e.target.value)}
                    className="w-full px-3 py-3 rounded-xl border bg-white/70 backdrop-blur-sm text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 transition-all shadow-sm disabled:opacity-60"
                    style={{ borderColor: `${azulMarino}35` }}
                  />
                </div>
              </div>

              {!busquedaRealizada && (
                <button
                  type="button"
                  onClick={buscarInvitado}
                  disabled={buscando}
                  className="w-full py-3 px-4 rounded-xl font-bold text-xs uppercase tracking-wider text-white shadow-md transition-all active:scale-95 disabled:opacity-50 cursor-pointer"
                  style={{ backgroundColor: azulMarino }}
                >
                  {buscando ? 'BUSCANDO INVITACIÓN...' : 'BUSCAR MI INVITACIÓN'}
                </button>
              )}
            </div>

            {/* MENSAJE DE ERROR */}
            {errorMsg && (
              <p className="text-red-600 text-xs text-center font-medium bg-red-50 p-2.5 rounded-lg border border-red-200">
                {errorMsg}
              </p>
            )}

            {/* PASO 2: FORMULARIO DETALLADO */}
            {busquedaRealizada && invitadoEncontrado && (
              <form onSubmit={submitConfirmacion} className="space-y-4 pt-2 border-t border-slate-200/80">
                
                {/* TARJETA DE INVITADO Y PASES */}
                <div 
                  className="p-3 rounded-xl bg-amber-50/80 border text-center space-y-1"
                  style={{ borderColor: `${doradoHex}66` }}
                >
                  <p className="text-xs font-bold" style={{ color: azulMarino }}>
                    ¡Hola {invitadoEncontrado.nombre}!
                  </p>
                  <p className="text-[11px] text-slate-600">
                    Tu invitación incluye un total de <strong style={{ color: doradoHex }}>{pasesMaximos} persona(s)</strong> (tú + {pasesMaximos > 1 ? pasesMaximos - 1 : 0} acompañante{pasesMaximos - 1 === 1 ? '' : 's'}).
                  </p>
                  {confirmacionPrevia && (
                    <p className="text-[10px] text-amber-700 font-medium pt-1 border-t border-amber-200/60 mt-1">
                      Ya habías registrado previamente {confirmacionPrevia.pases_confirmados} pase(s). Puedes actualizar tus datos a continuación.
                    </p>
                  )}
                </div>

                {/* ASISTENCIA */}
                <div>
                  <label className="block text-xs font-bold tracking-wide uppercase mb-1.5" style={{ color: azulMarino }}>
                    ¿Asistirás al evento?
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setAsistencia('si')}
                      className="py-3 px-3 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 border shadow-sm active:scale-95 cursor-pointer"
                      style={{
                        backgroundColor: asistencia === 'si' ? azulMarino : 'rgba(255, 255, 255, 0.75)',
                        color: asistencia === 'si' ? '#ffffff' : azulMarino,
                        borderColor: `${azulMarino}35`
                      }}
                    >
                      ¡Sí, ahí estaré!
                    </button>
                    <button
                      type="button"
                      onClick={() => setAsistencia('no')}
                      className="py-3 px-3 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 border shadow-sm active:scale-95 cursor-pointer"
                      style={{
                        backgroundColor: asistencia === 'no' ? azulMarino : 'rgba(255, 255, 255, 0.75)',
                        color: asistencia === 'no' ? '#ffffff' : azulMarino,
                        borderColor: `${azulMarino}35`
                      }}
                    >
                      No podré asistir
                    </button>
                  </div>
                </div>

                {/* PASES Y ACOMPAÑANTES */}
                {asistencia === 'si' && (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-bold tracking-wide uppercase mb-1" style={{ color: azulMarino }}>
                        Número de Pases a Confirmar
                      </label>
                      <select
                        value={pases}
                        onChange={(e) => setPases(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border bg-white/70 backdrop-blur-sm text-xs sm:text-sm text-slate-800 focus:outline-none focus:ring-2 transition-all cursor-pointer shadow-sm"
                        style={{ borderColor: `${azulMarino}35` }}
                      >
                        {Array.from({ length: pasesMaximos }, (_, i) => i + 1).map((num) => (
                          <option key={num} value={num}>
                            {num} {num === 1 ? 'Persona' : 'Personas'}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* MESA ASIGNADA */}
                    {usaMesas && (
                      <div>
                        <label className="block text-xs font-bold tracking-wide uppercase mb-1" style={{ color: azulMarino }}>
                          Mesa Asignada / Número de Mesa
                        </label>
                        <input
                          type="text"
                          placeholder="Ej. Mesa 4 / VIP"
                          value={mesa}
                          onChange={(e) => setMesa(e.target.value)}
                          className="w-full px-4 py-3 rounded-xl border bg-white/70 backdrop-blur-sm text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 transition-all shadow-sm"
                          style={{ borderColor: `${azulMarino}35` }}
                        />
                      </div>
                    )}

                    {/* CAMPOS ACOMPAÑANTES */}
                    {personas.length > 0 && (
                      <div className="space-y-3 pt-1 border-t border-slate-200/60">
                        <p className="text-[11px] font-semibold tracking-wider uppercase pt-1" style={{ color: azulMarino }}>
                          Ingresa los nombres de tus acompañantes:
                        </p>

                        {personas.map((persona, index) => (
                          <div 
                            key={index} 
                            className="p-3 rounded-xl bg-white/50 border backdrop-blur-sm space-y-2 shadow-xs"
                            style={{ borderColor: `${azulMarino}20` }}
                          >
                            <span className="text-[10px] font-bold uppercase tracking-wider block" style={{ color: doradoHex }}>
                              Acompañante {index + 1}
                            </span>

                            <div className="space-y-2">
                              <input
                                type="text"
                                required
                                placeholder={`Nombre acompañante ${index + 1} *`}
                                value={persona.nombre}
                                onChange={(e) => handleAcompanianteChange(index, 'nombre', e.target.value)}
                                className="w-full px-3 py-2 rounded-lg border bg-white/80 text-xs text-slate-800 placeholder-slate-400 focus:outline-none transition-all"
                                style={{ borderColor: `${azulMarino}30` }}
                              />
                              <div className="grid grid-cols-2 gap-2">
                                <input
                                  type="text"
                                  required
                                  placeholder="A. Paterno *"
                                  value={persona.apellidoPaterno}
                                  onChange={(e) => handleAcompanianteChange(index, 'apellidoPaterno', e.target.value)}
                                  className="w-full px-2 py-2 rounded-lg border bg-white/80 text-xs text-slate-800 placeholder-slate-400 focus:outline-none transition-all"
                                  style={{ borderColor: `${azulMarino}30` }}
                                />
                                <input
                                  type="text"
                                  placeholder="A. Materno"
                                  value={persona.apellidoMaterno}
                                  onChange={(e) => handleAcompanianteChange(index, 'apellidoMaterno', e.target.value)}
                                  className="w-full px-2 py-2 rounded-lg border bg-white/80 text-xs text-slate-800 placeholder-slate-400 focus:outline-none transition-all"
                                  style={{ borderColor: `${azulMarino}30` }}
                                />
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {/* MENSAJE O FELICITACIÓN */}
                <div>
                  <label className="block text-xs font-bold tracking-wide uppercase mb-1" style={{ color: azulMarino }}>
                    Mensaje o felicitación (Opcional)
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Escribe unas palabras para la festejada..."
                    value={mensaje}
                    onChange={(e) => setMensaje(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border bg-white/70 backdrop-blur-sm text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 transition-all resize-none shadow-sm"
                    style={{ borderColor: `${azulMarino}35` }}
                  ></textarea>
                </div>

                {/* MENSAJE ESPECIAL DE ASISTENCIA */}
                <div 
                  className="p-3.5 rounded-2xl bg-gradient-to-r from-amber-50/60 via-white/80 to-amber-50/60 border text-center space-y-1 shadow-2xs"
                  style={{ borderColor: `${doradoHex}55` }}
                >
                  <p className="text-[11px] font-heading italic tracking-wide" style={{ color: azulMarino }}>
                    ✨ "Tu presencia hará este día aún más especial. ¡Nos encantará compartir este gran momento contigo!" ✨
                  </p>
                </div>

                {/* BOTÓN ENVIAR / ACTUALIZAR */}
                <button
                  type="submit"
                  disabled={cargando}
                  className="w-full py-3.5 px-6 rounded-2xl font-heading text-xs sm:text-sm font-bold tracking-widest text-white uppercase shadow-lg transition-all duration-300 hover:scale-[1.01] active:scale-95 flex items-center justify-center gap-2 mt-3 disabled:opacity-50 cursor-pointer"
                  style={{ backgroundColor: azulMarino }}
                >
                  <svg className="w-4 h-4 text-[#d9a362]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                  </svg>
                  <span>
                    {cargando 
                      ? 'GUARDANDO...' 
                      : confirmacionPrevia 
                        ? 'ACTUALIZAR CONFIRMACIÓN' 
                        : 'ENVIAR CONFIRMACIÓN'}
                  </span>
                </button>

                {/* BOTÓN REINICIAR BÚSQUEDA */}
                <button
                  type="button"
                  onClick={resetBusqueda}
                  className="w-full text-[11px] text-slate-500 underline text-center pt-1 cursor-pointer"
                >
                  ¿No eres {invitadoEncontrado.nombre}? Cambiar nombre
                </button>

              </form>
            )}

          </div>
        )}
      </div>
    </section>
  );
};