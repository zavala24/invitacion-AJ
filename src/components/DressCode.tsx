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

export const DressCode: React.FC<DressCodeProps> = ({ dressCode, tema }) => {
  const [mostrarDetalles, setMostrarDetalles] = useState(false);

  const fuenteElegante = `"${tema.fuenteElegante}", "Cormorant Garamond", serif`;
  const colorTexto = tema.text || '#3b3732';
  const colorDorado = tema.accent || '#c4a97d';
  const colorBoton = '#a69374';

  const tipoVestimenta = dressCode?.tipo || 'Formal / Elegante';
  const notaSubtitulo = 'Una orientación para tu vestimenta';

  return (
    <section className="relative w-full flex items-center justify-center px-4 sm:px-6 pt-14 sm:pt-16 pb-12 select-none">
      {/* TARJETA CREMA MÁS ANCHA Y CON MAYOR ALTURA */}
      <div className="relative z-10 w-full max-w-md mx-auto rounded-3xl bg-[#f7f4eb] shadow-2xl overflow-hidden text-center border border-white/60 px-7 sm:px-9 py-12 sm:py-14">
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
          className="text-sm sm:text-base font-light leading-snug mb-8"
          style={{
            color: colorTexto,
            fontFamily: fuenteElegante,
          }}
        >
          {notaSubtitulo}
        </p>

        {/* BOTÓN VER MÁS */}
        <button
          type="button"
          onClick={() => setMostrarDetalles(true)}
          className="w-full max-w-[230px] mx-auto py-3 px-6 rounded-lg text-white text-sm sm:text-base tracking-wide shadow-md transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98]"
          style={{
            backgroundColor: colorBoton,
            fontFamily: fuenteElegante,
          }}
        >
          Ver más
        </button>
      </div>

      {/* MODAL DE DETALLES AL PULSAR "VER MÁS" */}
      {mostrarDetalles && (
        <div
          onClick={() => setMostrarDetalles(false)}
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm rounded-3xl bg-[#f7f4eb] p-6 text-center shadow-2xl border border-[#e6dec8] space-y-4"
          >
            <h3
              className="text-2xl font-normal"
              style={{ color: colorTexto, fontFamily: fuenteElegante }}
            >
              Dress Code
            </h3>

            <p
              className="text-lg font-medium tracking-wider uppercase"
              style={{ color: colorDorado, fontFamily: fuenteElegante }}
            >
              {tipoVestimenta}
            </p>

            <p
              className="text-sm leading-relaxed"
              style={{ color: colorTexto, fontFamily: fuenteElegante }}
            >
              Agradecemos su presencia en esta ocasión tan especial. Les pedimos
              cuidar los tonos de la paleta de la celebración y evitar el blanco
              reservado para la novia.
            </p>

            <button
              type="button"
              onClick={() => setMostrarDetalles(false)}
              className="mt-2 px-6 py-2 rounded-lg text-white text-sm shadow-sm transition-opacity hover:opacity-90"
              style={{
                backgroundColor: colorBoton,
                fontFamily: fuenteElegante,
              }}
            >
              Cerrar
            </button>
          </div>
        </div>
      )}
    </section>
  );
};