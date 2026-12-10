import React from 'react';
import type { InvitacionConfig } from '../types/invitacion';
import { buildCeremonyData } from '../utils/ceremonyData';
import { ParchmentCard } from './ParchmentCard';

interface CivilCeremonyProps {
  general?: InvitacionConfig['general'];
  ceremoniaCivil?: InvitacionConfig['ceremoniaCivil'];
  tema: InvitacionConfig['tema'];
}

const AnillosCivilIcono = () => (
  <svg
    viewBox="0 0 120 75"
    className="w-20 h-14 drop-shadow-sm"
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="civilAnillo1" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#f7e4b2" />
        <stop offset="35%" stopColor="#d9a362" />
        <stop offset="70%" stopColor="#9e6d32" />
        <stop offset="100%" stopColor="#f3d899" />
      </linearGradient>
      <linearGradient id="civilAnillo2" x1="100%" y1="0%" x2="0%" y2="100%">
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
      stroke="url(#civilAnillo1)"
      strokeWidth="6.5"
    />
    <ellipse
      cx="75"
      cy="35"
      rx="24"
      ry="19"
      transform="rotate(16 75 35)"
      fill="none"
      stroke="url(#civilAnillo2)"
      strokeWidth="7"
    />
    <circle cx="88" cy="21" r="2.2" fill="#fffdf7" opacity="0.9" />
  </svg>
);

export const CivilCeremony: React.FC<CivilCeremonyProps> = ({
  general,
  ceremoniaCivil,
  tema,
}) => {
  if (!ceremoniaCivil || !ceremoniaCivil.lugar) return null;

  const { mes, diaSemana, diaNumero, anio, horaFormateada, mapsLink } =
    buildCeremonyData(general, ceremoniaCivil);

  return (
    <section className="relative w-full flex items-center justify-center px-5 py-2.5 overflow-hidden select-none">
      <div className="w-full">
        <ParchmentCard
          titulo="CEREMONIA CIVIL"
          tema={tema}
          icono={<AnillosCivilIcono />}
          mes={mes}
          diaSemana={diaSemana}
          diaNumero={diaNumero}
          anio={anio}
          hora={horaFormateada}
          lugar={ceremoniaCivil.lugar}
          ctaTexto="¿Cómo llegar?"
          ctaHref={mapsLink}
        />
      </div>
    </section>
  );
};