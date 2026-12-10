import React, { useState } from 'react';
import type { InvitacionConfig } from '../types/invitacion';
import { RSVPForm } from './RSVPForm';

interface RsvpSectionProps {
  general: InvitacionConfig['general'];
  tema: InvitacionConfig['tema'];
}

const ChecklistIcono = ({ color }: { color: string }) => (
  <svg
    viewBox="0 0 64 64"
    className="w-12 h-12 mx-auto"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M14 20 L18 24 L25 16"
      stroke={color}
      strokeWidth="3.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <line
      x1="31"
      y1="20"
      x2="50"
      y2="20"
      stroke={color}
      strokeWidth="4.5"
      strokeLinecap="round"
    />
    <path
      d="M14 34 L18 38 L25 30"
      stroke={color}
      strokeWidth="3.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <line
      x1="31"
      y1="34"
      x2="50"
      y2="34"
      stroke={color}
      strokeWidth="4.5"
      strokeLinecap="round"
    />
    <circle cx="19" cy="48" r="3" fill={color} />
    <line
      x1="31"
      y1="48"
      x2="50"
      y2="48"
      stroke={color}
      strokeWidth="4.5"
      strokeLinecap="round"
    />
  </svg>
);

export const RsvpSection: React.FC<RsvpSectionProps> = ({ general, tema }) => {
  const [abierto, setAbierto] = useState(false);

  const fuenteElegante = `"${tema?.fuenteElegante || 'Cormorant Garamond'}", "Cormorant Garamond", "Playfair Display", Georgia, serif`;
  const colorChampagne = tema?.accent || '#c4a97d';
  const colorTexto = tema?.text || '#3b3732';
  const colorBoton = '#a69374';

  return (
    <>
      <section
        className="relative w-full min-h-[580px] flex items-center justify-center py-24 px-6 overflow-hidden select-none"
        style={{ backgroundColor: '#f6f3ea' }}
      >
        <div className="relative z-10 w-full max-w-md mx-auto text-center flex flex-col items-center justify-center space-y-6">
          <h2
            className="text-4xl sm:text-5xl font-normal tracking-wide leading-tight"
            style={{
              color: colorTexto,
              fontFamily: fuenteElegante,
            }}
          >
            Confirmación
          </h2>

          <p
            className="text-lg sm:text-xl italic leading-snug max-w-[260px]"
            style={{
              color: colorChampagne,
              fontFamily: fuenteElegante,
            }}
          >
            ¿Nos acompañas en este día tan especial?
          </p>

          <div className="py-2">
            <ChecklistIcono color={colorChampagne} />
          </div>

          <div className="pt-1 w-full flex justify-center">
            <button
              type="button"
              onClick={() => setAbierto(true)}
              className="inline-flex items-center justify-center w-full max-w-[240px] py-3 px-6 rounded-xl text-sm sm:text-base font-normal text-[#f7f4eb] shadow-md transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
              style={{
                backgroundColor: colorBoton,
                fontFamily: fuenteElegante,
              }}
            >
              Confirmar asistencia
            </button>
          </div>
        </div>
      </section>

      <RSVPForm
        general={general}
        tema={tema}
        isModal
        abierto={abierto}
        onClose={() => setAbierto(false)}
      />
    </>
  );
};