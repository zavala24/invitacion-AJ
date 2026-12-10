import React from 'react';
import type { InvitacionConfig } from '../types/invitacion';
import { buildCeremonyData } from '../utils/ceremonyData';

interface CelebrationSectionProps {
  general?: InvitacionConfig['general'];
  recepcion?: InvitacionConfig['recepcion'];
  tema: InvitacionConfig['tema'];
}

export const CelebrationSection: React.FC<CelebrationSectionProps> = ({
  general,
  recepcion,
  tema,
}) => {
  if (!recepcion || !recepcion.lugar) return null;

  const fuenteElegante = `"${tema.fuenteElegante}", "Playfair Display", serif`;
  const colorChampagne = tema.accent || '#d9a362';
  const colorTextoOscuro = tema.text || '#1e293b';

  const eventoComoCeremonia = {
    lugar: recepcion.lugar,
    direccion: recepcion.direccion,
    hora: recepcion.hora,
    googleMapsUrl: recepcion.googleMapsUrl,
  };

  const { mes, diaSemana, diaNumero, anio, horaFormateada, mapsLink } =
    buildCeremonyData(general, eventoComoCeremonia);

  return (
    <div className="relative w-full flex items-center justify-center px-5 py-8 select-none">
      <div className="relative z-10 w-full max-w-[295px] mx-auto rounded-3xl bg-[#f7f4eb]/80 backdrop-blur-[1px] shadow-xl text-center border border-[#cbbca0]/40">
        {/* Copas y título CELEBRACIÓN */}
        <div className="pt-6 pb-5 px-5 flex flex-col items-center">
<svg
            viewBox="0 0 130 95"
            className="w-28 h-24 sm:w-32 sm:h-28 mb-1.5 drop-shadow-sm"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="copaChampagne1" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#fff3cf" />
                <stop offset="50%" stopColor="#e6c37a" />
                <stop offset="100%" stopColor="#b3843e" />
              </linearGradient>
              <linearGradient id="copaVidrio" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0.85" />
                <stop offset="50%" stopColor="#efe6d5" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#d8ccb8" stopOpacity="0.75" />
              </linearGradient>
            </defs>

            {/* Copa izquierda inclinada */}
            <g transform="rotate(-14 52 48)">
              <path
                d="M42 12 L62 12 L58.5 42 C58 48 46 48 45.5 42 Z"
                fill="url(#copaVidrio)"
                stroke="#c7b699"
                strokeWidth="1.3"
              />
              <path
                d="M44 24 L60 24 L58.5 42 C58 46.5 46 46.5 45.5 42 Z"
                fill="url(#copaChampagne1)"
              />
              <line x1="52" y1="47" x2="52" y2="74" stroke="#c7b699" strokeWidth="1.6" />
              <ellipse cx="52" cy="75" rx="12" ry="2.5" fill="none" stroke="#c7b699" strokeWidth="1.5" />
              {/* Moño blanco */}
              <path d="M47 53 L39 60 L44 62.5 Z" fill="#faf7f2" stroke="#d5cab8" strokeWidth="1" />
              <path d="M57 53 L65 60 L60 62.5 Z" fill="#faf7f2" stroke="#d5cab8" strokeWidth="1" />
              <circle cx="52" cy="54.5" r="2.5" fill="#faf7f2" stroke="#d5cab8" strokeWidth="1" />
            </g>

            {/* Copa derecha inclinada brindando */}
            <g transform="rotate(14 78 48)">
              <path
                d="M68 12 L88 12 L84.5 42 C84 48 72 48 71.5 42 Z"
                fill="url(#copaVidrio)"
                stroke="#c7b699"
                strokeWidth="1.3"
              />
              <path
                d="M70 24 L86 24 L84.5 42 C84 46.5 72 46.5 71.5 42 Z"
                fill="url(#copaChampagne1)"
              />
              <line x1="78" y1="47" x2="78" y2="74" stroke="#c7b699" strokeWidth="1.6" />
              <ellipse cx="78" cy="75" rx="12" ry="2.5" fill="none" stroke="#c7b699" strokeWidth="1.5" />
              {/* Moño blanco */}
              <path d="M73 53 L65 60 L70 62.5 Z" fill="#faf7f2" stroke="#d5cab8" strokeWidth="1" />
              <path d="M83 53 L91 60 L86 62.5 Z" fill="#faf7f2" stroke="#d5cab8" strokeWidth="1" />
              <circle cx="78" cy="54.5" r="2.5" fill="#faf7f2" stroke="#d5cab8" strokeWidth="1" />
            </g>
          </svg>

          <h2
            className="text-2xl sm:text-3xl font-normal tracking-[0.14em] uppercase"
            style={{
              color: colorChampagne,
              fontFamily: fuenteElegante,
            }}
          >
            CELEBRACIÓN
          </h2>
        </div>

        {/* Línea divisoria interna de la tarjeta */}
        <div className="w-full h-[1px] bg-[#cbbca0]/50" />

        {/* Fecha, hora, lugar y botón */}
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
            {recepcion.lugar}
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
    </div>
  );
};