import React, { useState } from 'react';
import type { InvitacionConfig } from '../types/invitacion';

interface DressCodeProps {
  dressCode?: InvitacionConfig['dressCode'];
  tema: InvitacionConfig['tema'];
}

const MoñoIcono = ({ color }: { color: string }) => (
  <svg
    viewBox="0 0 110 56"
    className="w-28 h-14 mx-auto"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M47 28 L16 12 C12 10 10 14 11 28 C10 42 12 46 16 44 Z"
      stroke={color}
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
    <path
      d="M63 28 L94 12 C98 10 100 14 99 28 C100 42 98 46 94 44 Z"
      stroke={color}
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
    <rect
      x="47"
      y="20"
      width="16"
      height="16"
      rx="4"
      fill="#f7f4eb"
      stroke={color}
      strokeWidth="1.6"
    />
  </svg>
);

const COLORES_EVITAR = [
  { nombre: 'Blanco', hex: '#ffffff', borde: '#3b3732' },
  { nombre: 'Champagne', hex: '#c8a464', borde: '#b08c4e' },
  { nombre: 'Beige', hex: '#efe9d8', borde: '#cfc4a6' },
  { nombre: 'Rojo', hex: '#9e1b3b', borde: '#7d132d' },
];

const ETIQUETAS_ELLOS = [
  'Traje formal',
  'Camisa manga larga formal',
  'Corbata o moño',
  'Zapatos formales',
];

const ETIQUETAS_ELLAS = [
  'Vestido largo, color de tu preferencia',
  'Tacones (pueden ser de aguja)',
];

export const DressCode: React.FC<DressCodeProps> = ({ dressCode, tema }) => {
  const [mostrarDetalles, setMostrarDetalles] = useState(false);
  const [errorImagen, setErrorImagen] = useState(false);

  const fuenteElegante = `"${tema.fuenteElegante}", "Cormorant Garamond", serif`;
  const colorTexto = tema.text || '#3b3732';
  const colorDorado = tema.accent || '#c4a97d';
  const colorBoton = '#8f7b5c';
  const rutaVestimenta =
    tema?.iconos?.vestimenta || '/iconos/vestimentaInvitados.png';

  const tipoVestimenta = dressCode?.tipo || 'Formal / Elegante';
  const notaSubtitulo = 'Una orientación para tu vestimenta';

  const abrirModal = () => {
    setErrorImagen(false);
    setMostrarDetalles(true);
  };

  return (
    <section className="relative w-full flex items-center justify-center px-4 sm:px-6 pt-14 sm:pt-16 pb-12 select-none">
      {/* TARJETA CREMA PRINCIPAL */}
      <div className="relative z-10 w-full max-w-md mx-auto rounded-3xl bg-[#f7f4eb] shadow-2xl overflow-hidden text-center border border-[#d9cbb0]/70 px-7 sm:px-9 py-12 sm:py-14">
        <h2
          className="text-3xl sm:text-4xl font-normal tracking-wide leading-tight"
          style={{
            color: colorTexto,
            fontFamily: fuenteElegante,
          }}
        >
          Dress Code
        </h2>

        {/* ÍCONO DE MOÑO */}
        <div className="my-10 sm:my-12 flex justify-center">
          <MoñoIcono color={colorDorado} />
        </div>

        {/* SUBTÍTULO */}
        <p
          className="text-sm sm:text-base font-normal leading-snug mb-8"
          style={{
            color: `${colorTexto}cc`,
            fontFamily: fuenteElegante,
          }}
        >
          {notaSubtitulo}
        </p>

        {/* BOTÓN VER MÁS */}
        <button
          type="button"
          onClick={abrirModal}
          className="w-full max-w-[230px] mx-auto py-3 px-6 rounded-xl text-[#fdfbf7] text-sm sm:text-base tracking-wider uppercase shadow-md transition-all duration-200 hover:scale-[1.02] hover:brightness-105 active:scale-[0.98] cursor-pointer"
          style={{
            backgroundColor: colorBoton,
            fontFamily: fuenteElegante,
          }}
        >
          Ver más
        </button>
      </div>

      {/* MODAL DE DETALLES - VERSIÓN PRO */}
      {mostrarDetalles && (
        <div
          onClick={() => setMostrarDetalles(false)}
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-3xl bg-[#f7f4eb] p-5 sm:p-7 text-center shadow-2xl border border-[#c4a97d]/60"
            style={{
              color: colorTexto,
              fontFamily: fuenteElegante,
            }}
          >
            {/* MARCO INTERIOR EDITORIAL SUTIL */}
            <div
              className="rounded-2xl border p-4 sm:p-6"
              style={{ borderColor: `${colorDorado}55` }}
            >
              {/* BOTÓN SUPERIOR DE CERRAR */}
              <div className="flex justify-end -mt-1 -mr-1 mb-1">
                <button
                  type="button"
                  onClick={() => setMostrarDetalles(false)}
                  aria-label="Cerrar ventana"
                  className="w-8 h-8 rounded-full flex items-center justify-center text-sm transition-colors hover:bg-[#3b3732]/10 cursor-pointer"
                  style={{ color: colorTexto }}
                >
                  ✕
                </button>
              </div>

              {/* ENCABEZADO CON CONTRASTE */}
              <span
                className="inline-block text-[11px] uppercase tracking-[0.28em] px-3 py-0.5 rounded-full border mb-2"
                style={{
                  borderColor: `${colorDorado}70`,
                  color: colorBoton,
                }}
              >
                Etiqueta
              </span>

              <h3
                className="text-3xl sm:text-4xl italic font-normal leading-none"
                style={{ color: colorTexto }}
              >
                Dress Code
              </h3>

              <p
                className="text-sm sm:text-base font-semibold tracking-[0.22em] uppercase mt-2"
                style={{ color: colorBoton }}
              >
                {tipoVestimenta}
              </p>

              <p
                className="text-xs sm:text-sm leading-relaxed mt-3 max-w-md mx-auto"
                style={{ color: `${colorTexto}d9` }}
              >
                {dressCode?.nota ||
                  'Queremos que luzcan espectaculares y cómodos para disfrutar de nuestra celebración.'}
              </p>

              {/* BLOQUE PRINCIPAL: ELLOS / ILUSTRACIÓN / ELLAS */}
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-12 items-center gap-3 sm:gap-2">
                {/* ELLOS */}
                <div className="sm:col-span-4 rounded-2xl bg-[#efe9da]/80 border border-[#c4a97d]/35 p-3 text-left h-full flex flex-col justify-center">
                  <p
                    className="text-center text-base sm:text-lg font-semibold tracking-wide pb-1.5 mb-2 border-b"
                    style={{
                      color: colorTexto,
                      borderColor: `${colorDorado}45`,
                    }}
                  >
                    Ellos
                  </p>
                  <ul className="space-y-1.5 text-xs leading-snug text-[#3b3732]/90">
                    {ETIQUETAS_ELLOS.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span
                          className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0"
                          style={{ backgroundColor: colorBoton }}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* ILUSTRACIÓN CENTRAL */}
                <div className="sm:col-span-4 relative flex items-center justify-center py-2 px-1">
                  <div
                    aria-hidden="true"
                    className="absolute w-28 h-28 rounded-full blur-xl opacity-45 pointer-events-none"
                    style={{ backgroundColor: colorDorado }}
                  />
                  {!errorImagen ? (
                    <img
                      src={rutaVestimenta}
                      alt="Guía de vestimenta para invitados"
                      onError={() => setErrorImagen(true)}
                      className="relative z-10 w-full max-h-48 object-contain drop-shadow-md select-none"
                    />
                  ) : (
                    <MoñoIcono color={colorDorado} />
                  )}
                </div>

                {/* ELLAS */}
                <div className="sm:col-span-4 rounded-2xl bg-[#efe9da]/80 border border-[#c4a97d]/35 p-3 text-left h-full flex flex-col justify-center">
                  <p
                    className="text-center text-base sm:text-lg font-semibold tracking-wide pb-1.5 mb-2 border-b"
                    style={{
                      color: colorTexto,
                      borderColor: `${colorDorado}45`,
                    }}
                  >
                    Ellas
                  </p>
                  <ul className="space-y-1.5 text-xs leading-snug text-[#3b3732]/90">
                    {ETIQUETAS_ELLAS.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span
                          className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0"
                          style={{ backgroundColor: colorBoton }}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* COLORES A EVITAR */}
              <div
                className="mt-6 rounded-2xl bg-[#efe9da]/65 p-4 border"
                style={{ borderColor: `${colorDorado}55` }}
              >
                <p
                  className="text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] mb-3"
                  style={{ color: colorTexto }}
                >
                  Colores a evitar
                </p>

                <div className="grid grid-cols-4 gap-2">
                  {COLORES_EVITAR.map((color) => (
                    <div
                      key={color.nombre}
                      className="flex flex-col items-center gap-1.5"
                    >
                      <span
                        className="w-8 h-8 sm:w-9 sm:h-9 rounded-full shadow-xs ring-2 ring-white/80"
                        style={{
                          backgroundColor: color.hex,
                          border: `1.5px solid ${color.borde}`,
                        }}
                      />
                      <span
                        className="text-xs font-medium leading-tight"
                        style={{ color: colorTexto }}
                      >
                        {color.nombre}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* DETALLES QUE SUMAN */}
              <div className="mt-6">
                <div className="flex items-center gap-2.5 mb-3">
                  <span
                    className="h-px flex-1"
                    style={{ backgroundColor: `${colorDorado}65` }}
                  />
                  <span
                    className="text-xs uppercase tracking-[0.18em] font-semibold"
                    style={{ color: colorBoton }}
                  >
                    Detalles que suman
                  </span>
                  <span
                    className="h-px flex-1"
                    style={{ backgroundColor: `${colorDorado}65` }}
                  />
                </div>

                <div className="grid grid-cols-2 gap-2.5 text-center">
                  <div
                    className="rounded-xl py-2.5 px-2 bg-[#f7f4eb] border text-xs font-medium"
                    style={{
                      borderColor: `${colorDorado}50`,
                      color: colorTexto,
                    }}
                  >
                    Joyería estratégica
                  </div>
                  <div
                    className="rounded-xl py-2.5 px-2 bg-[#f7f4eb] border text-xs font-medium"
                    style={{
                      borderColor: `${colorDorado}50`,
                      color: colorTexto,
                    }}
                  >
                    Clutch proporcionado
                  </div>
                </div>
              </div>

              {/* CIERRE */}
              <p
                className="mt-6 italic text-base sm:text-lg leading-snug"
                style={{ color: colorTexto }}
              >
                Gracias por ser parte de este día tan especial
              </p>

              <button
                type="button"
                onClick={() => setMostrarDetalles(false)}
                className="mt-5 px-8 py-2.5 rounded-xl text-[#fdfbf7] text-sm tracking-wider uppercase shadow-sm transition-all hover:brightness-105 cursor-pointer"
                style={{
                  backgroundColor: colorBoton,
                  fontFamily: fuenteElegante,
                }}
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};