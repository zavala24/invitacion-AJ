import React from 'react';
import type { InvitacionConfig } from '../types/invitacion';
import { buildCeremonyData } from '../utils/ceremonyData';

interface CeremonySectionProps {
  general?: InvitacionConfig['general'];
  ceremonia?: InvitacionConfig['ceremonia'];
  tema: InvitacionConfig['tema'];
}

export const CeremonySection: React.FC<CeremonySectionProps> = ({
  general,
  ceremonia,
  tema,
}) => {
  if (!ceremonia || !ceremonia.lugar) return null;

  const fuenteElegante = `"${tema.fuenteElegante}", "Playfair Display", serif`;
  const colorChampagne = tema.accent || '#d9a362';
  const colorTextoOscuro = tema.text || '#1e293b';

  const { mes, diaSemana, diaNumero, anio, horaFormateada, mapsLink } =
    buildCeremonyData(general, ceremonia);

  return (
    <section className="relative w-full min-h-[600px] flex items-center justify-center px-5 pt-28 pb-16 overflow-hidden select-none">
      <div className="relative z-10 w-full max-w-[295px] mx-auto mt-10 rounded-3xl bg-[#f7f4eb]/95 shadow-2xl overflow-hidden text-center border border-white/60">
        <div className="pt-6 pb-5 px-5 flex flex-col items-center">
          <svg
            viewBox="0 0 120 75"
            className="w-20 h-14 mb-2 drop-shadow-sm"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="ceremoniaAnillo1" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#f7e4b2" />
                <stop offset="35%" stopColor="#d9a362" />
                <stop offset="70%" stopColor="#9e6d32" />
                <stop offset="100%" stopColor="#f3d899" />
              </linearGradient>
              <linearGradient id="ceremoniaAnillo2" x1="100%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#fff0c4" />
                <stop offset="40%" stopColor="#d49b54" />
                <stop offset="75%" stopColor="#8f6028" />
                <stop offset="100%" stopColor="#eed28e" />
              </linearGradient>
            </defs>
            <ellipse
              cx="45"
              cy="42"
              rx="23"
              ry="18"
              transform="rotate(-14 45 42)"
              fill="none"
              stroke="url(#ceremoniaAnillo1)"
              strokeWidth="6.5"
            />
            <ellipse
              cx="75"
              cy="35"
              rx="24"
              ry="19"
              transform="rotate(16 75 35)"
              fill="none"
              stroke="url(#ceremoniaAnillo2)"
              strokeWidth="7"
            />
            <circle cx="88" cy="21" r="2.2" fill="#fffdf7" opacity="0.9" />
          </svg>

          <h2
            className="text-2xl sm:text-3xl font-normal tracking-[0.14em] uppercase"
            style={{
              color: colorChampagne,
              fontFamily: fuenteElegante,
            }}
          >
            CEREMONIA
          </h2>
        </div>

        <div className="w-full h-[1px] bg-[#cbbca0]/60" />

        <div className="pt-5 pb-7 px-5 flex flex-col items-center space-y-4">
          <p
            className="text-sm sm:text-base font-normal tracking-[0.26em] uppercase"
            style={{
              color: colorTextoOscuro,
              fontFamily: fuenteElegante,
            }}
          >
            {mes}
          </p>

          <div className="grid grid-cols-3 items-center w-full gap-1.5">
            <div className="flex flex-col items-center">
              <span
                className="text-xs sm:text-sm font-normal tracking-[0.14em] uppercase pb-1 w-full border-b"
                style={{
                  color: colorTextoOscuro,
                  borderColor: colorChampagne,
                  fontFamily: fuenteElegante,
                }}
              >
                {diaSemana}
              </span>
            </div>

            <div className="flex flex-col items-center justify-center">
              <span
                className="text-4xl sm:text-5xl font-normal leading-none tabular-nums"
                style={{
                  color: colorTextoOscuro,
                  fontFamily: fuenteElegante,
                }}
              >
                {diaNumero}
              </span>
              <span
                className="text-base sm:text-lg font-normal tracking-[0.14em] mt-1 tabular-nums"
                style={{
                  color: colorTextoOscuro,
                  fontFamily: fuenteElegante,
                }}
              >
                {anio}
              </span>
            </div>

            <div className="flex flex-col items-center">
              <span
                className="text-xs sm:text-sm font-normal tracking-[0.1em] uppercase pb-1 w-full border-b tabular-nums"
                style={{
                  color: colorTextoOscuro,
                  borderColor: colorChampagne,
                  fontFamily: fuenteElegante,
                }}
              >
                {horaFormateada}
              </span>
            </div>
          </div>

          <p
            className="text-base sm:text-lg font-normal pt-0.5 leading-snug"
            style={{
              color: colorTextoOscuro,
              fontFamily: fuenteElegante,
            }}
          >
            {ceremonia.lugar}
          </p>

          <a
            href={mapsLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center w-4/5 py-2.5 px-5 rounded-xl text-sm sm:text-base font-normal text-[#f7f4eb] shadow-md transition-transform duration-200 hover:scale-[1.02] active:scale-[0.99]"
            style={{
              backgroundColor: '#a69374',
              fontFamily: fuenteElegante,
            }}
          >
            ¿Cómo llegar?
          </a>
        </div>
      </div>
    </section>
  );
};