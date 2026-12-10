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
    viewBox="0 0 120 75"
    className="w-20 h-14 drop-shadow-sm"
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="copaDorada1" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#f7e4b2" />
        <stop offset="40%" stopColor="#d9a362" />
        <stop offset="80%" stopColor="#9e6d32" />
        <stop offset="100%" stopColor="#f3d899" />
      </linearGradient>
    </defs>
    <path
      d="M36 14 L52 14 L50 32 C49 38 46 41 44 42 L44 56 L51 58 L37 58 L44 56 L44 42 C42 41 39 38 38 32 Z"
      fill="none"
      stroke="url(#copaDorada1)"
      strokeWidth="2.4"
      strokeLinejoin="round"
    />
    <path
      d="M68 14 L84 14 L82 32 C81 38 78 41 76 42 L76 56 L83 58 L69 58 L76 56 L76 42 C74 41 71 38 70 32 Z"
      fill="none"
      stroke="url(#copaDorada1)"
      strokeWidth="2.4"
      strokeLinejoin="round"
    />
  </svg>
);

export const CelebrationSection: React.FC<CelebrationSectionProps> = ({
  general,
  recepcion,
  tema,
}) => {
  if (!recepcion || !recepcion.lugar) return null;

  const { mes, diaSemana, diaNumero, anio, horaFormateada, mapsLink } =
    buildCeremonyData(general, recepcion);

  return (
    <section className="relative w-full flex items-center justify-center px-5 py-2.5 overflow-hidden select-none">
      <div className="w-full">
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
    </section>
  );
};