import React from 'react';
import type { InvitacionConfig } from '../types/invitacion';
import { buildCeremonyData } from '../utils/ceremonyData';
import { ParchmentCard } from './ParchmentCard';

interface CelebrationSectionProps {
  general?: InvitacionConfig['general'];
  recepcion?: InvitacionConfig['recepcion'];
  tema: InvitacionConfig['tema'];
}

const CopasIcono = () => (
  <svg
    viewBox="0 0 130 95"
    className="w-28 h-24 sm:w-32 sm:h-28 drop-shadow-sm"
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
      <path d="M47 53 L39 60 L44 62.5 Z" fill="#faf7f2" stroke="#d5cab8" strokeWidth="1" />
      <path d="M57 53 L65 60 L60 62.5 Z" fill="#faf7f2" stroke="#d5cab8" strokeWidth="1" />
      <circle cx="52" cy="54.5" r="2.5" fill="#faf7f2" stroke="#d5cab8" strokeWidth="1" />
    </g>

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
      <path d="M73 53 L65 60 L70 62.5 Z" fill="#faf7f2" stroke="#d5cab8" strokeWidth="1" />
      <path d="M83 53 L91 60 L86 62.5 Z" fill="#faf7f2" stroke="#d5cab8" strokeWidth="1" />
      <circle cx="78" cy="54.5" r="2.5" fill="#faf7f2" stroke="#d5cab8" strokeWidth="1" />
    </g>
  </svg>
);

export const CelebrationSection: React.FC<CelebrationSectionProps> = ({
  general,
  recepcion,
  tema,
}) => {
  if (!recepcion || !recepcion.lugar) return null;

  const { mes, diaSemana, diaNumero, anio, horaFormateada, mapsLink } =
    buildCeremonyData(general, {
      lugar: recepcion.lugar,
      direccion: recepcion.direccion,
      hora: recepcion.hora,
      googleMapsUrl: recepcion.googleMapsUrl,
    });

  return (
    <div className="relative w-full flex items-center justify-center px-5 py-8 select-none">
      <ParchmentCard
        titulo="CELEBRACIÓN"
        tema={tema}
        icono={<CopasIcono />}
        mes={mes}
        diaSemana={diaSemana}
        diaNumero={diaNumero}
        anio={anio}
        hora={horaFormateada}
        lugar={recepcion.lugar}
        ctaTexto="¿Cómo llegar?"
        ctaHref={mapsLink}
      />
    </div>
  );
};