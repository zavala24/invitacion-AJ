import React from 'react';
import type { InvitacionConfig } from '../types/invitacion';
import { useCountdown } from '../hooks/useCountdown';

interface CountdownProps {
  general: InvitacionConfig['general'];
  tema: InvitacionConfig['tema'];
}

export const Countdown: React.FC<CountdownProps> = ({ general, tema }) => {
  const timeLeft = useCountdown(general.fechaIso);

  const fuenteElegante = `"${tema.fuenteElegante}", "Playfair Display", serif`;
  const colorChampagne = tema.accent;
  const colorNumero = tema.text;

  const unidades = [
    { valor: timeLeft.dias, etiqueta: 'Días' },
    { valor: timeLeft.horas, etiqueta: 'hr' },
    { valor: timeLeft.minutos, etiqueta: 'min' },
    { valor: timeLeft.segundos, etiqueta: 'seg' },
  ];

  return (
    <section
      className="relative w-full min-h-[580px] flex items-center justify-center px-4 py-24 overflow-hidden select-none"
      style={{ backgroundColor: '#f6f3ea' }}
    >
      <div className="relative z-10 w-full max-w-md mx-auto text-center flex flex-col items-center justify-center space-y-6">
        <p
          className="text-4xl sm:text-5xl font-normal tracking-wide"
          style={{
            color: colorChampagne,
            fontFamily: fuenteElegante,
          }}
        >
          Faltan
        </p>

        <div className="grid grid-cols-4 items-center w-full py-2">
          {unidades.map((item, index) => (
            <div
              key={item.etiqueta}
              className={`flex flex-col items-center justify-center px-1 ${
                index < 3 ? 'border-r border-[#8d9685]/60' : ''
              }`}
            >
              <span
                className="text-3xl sm:text-4xl font-normal leading-none tabular-nums"
                style={{
                  color: colorNumero,
                  fontFamily: fuenteElegante,
                }}
              >
                {item.valor}
              </span>
              <span
                className="text-sm sm:text-base font-normal mt-2"
                style={{
                  color: colorChampagne,
                  fontFamily: fuenteElegante,
                }}
              >
                {item.etiqueta}
              </span>
            </div>
          ))}
        </div>

        <div className="pt-1 flex flex-col items-center space-y-2.5">
          <svg
            viewBox="0 0 24 24"
            className="w-6 h-6 fill-current"
            style={{ color: colorChampagne }}
            aria-hidden="true"
          >
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>

          {general.fechaTexto && (
            <p
              className="text-xl sm:text-2xl tracking-[0.16em]"
              style={{
                color: colorChampagne,
                fontFamily: fuenteElegante,
              }}
            >
              {general.fechaTexto}
            </p>
          )}
        </div>
      </div>
    </section>
  );
};