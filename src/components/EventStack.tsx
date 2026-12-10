import React from 'react';
import type { EventoInfo, InvitacionConfig } from '../types/invitacion';
import { buildCeremonyData } from '../utils/ceremonyData';
import { ParchmentCard } from './ParchmentCard';

interface EventStackProps {
  general?: InvitacionConfig['general'];
  ceremonia?: EventoInfo;
  ceremoniaCivil?: EventoInfo;
  recepcion?: EventoInfo;
  tema: InvitacionConfig['tema'];
}

const AnillosIcono = ({ idPrefix }: { idPrefix: string }) => (
  <svg
    viewBox="0 0 120 75"
    className="w-20 h-14 drop-shadow-sm"
    aria-hidden="true"
  >
    <defs>
      <linearGradient id={`${idPrefix}1`} x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#f7e4b2" />
        <stop offset="35%" stopColor="#d9a362" />
        <stop offset="70%" stopColor="#9e6d32" />
        <stop offset="100%" stopColor="#f3d899" />
      </linearGradient>
      <linearGradient id={`${idPrefix}2`} x1="100%" y1="0%" x2="0%" y2="100%">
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
      stroke={`url(#${idPrefix}1)`}
      strokeWidth="6.5"
    />
    <ellipse
      cx="75"
      cy="35"
      rx="24"
      ry="19"
      transform="rotate(16 75 35)"
      fill="none"
      stroke={`url(#${idPrefix}2)`}
      strokeWidth="7"
    />
    <circle cx="88" cy="21" r="2.2" fill="#fffdf7" opacity="0.9" />
  </svg>
);

const CopasIcono = () => (
  <svg
    viewBox="0 0 120 75"
    className="w-20 h-14 drop-shadow-sm"
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="copaDoradaStack" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#f7e4b2" />
        <stop offset="40%" stopColor="#d9a362" />
        <stop offset="80%" stopColor="#9e6d32" />
        <stop offset="100%" stopColor="#f3d899" />
      </linearGradient>
    </defs>
    <path
      d="M36 14 L52 14 L50 32 C49 38 46 41 44 42 L44 56 L51 58 L37 58 L44 56 L44 42 C42 41 39 38 38 32 Z"
      fill="none"
      stroke="url(#copaDoradaStack)"
      strokeWidth="2.4"
      strokeLinejoin="round"
    />
    <path
      d="M68 14 L84 14 L82 32 C81 38 78 41 76 42 L76 56 L83 58 L69 58 L76 56 L76 42 C74 41 71 38 70 32 Z"
      fill="none"
      stroke="url(#copaDoradaStack)"
      strokeWidth="2.4"
      strokeLinejoin="round"
    />
  </svg>
);

export const EventStack: React.FC<EventStackProps> = ({
  general,
  ceremonia,
  ceremoniaCivil,
  recepcion,
  tema,
}) => {
  const eventos = [
    {
      key: 'ceremonia',
      titulo: 'CEREMONIA',
      data: ceremonia,
      icono: <AnillosIcono idPrefix="cerAnillo" />,
    },
    {
      key: 'civil',
      titulo: 'CEREMONIA CIVIL',
      data: ceremoniaCivil,
      icono: <AnillosIcono idPrefix="civAnillo" />,
    },
    {
      key: 'celebracion',
      titulo: 'CELEBRACIÓN',
      data: recepcion,
      icono: <CopasIcono />,
    },
  ].filter((item) => Boolean(item.data?.lugar));

  if (eventos.length === 0) return null;

  return (
    <section
      id="ceremonia"
      className="relative w-full px-5 py-8 flex flex-col items-center gap-6 select-none"
    >
      {eventos.map(({ key, titulo, data, icono }) => {
        const { mes, diaSemana, diaNumero, anio, horaFormateada, mapsLink } =
          buildCeremonyData(general, data!);

        return (
          <ParchmentCard
            key={key}
            titulo={titulo}
            tema={tema}
            icono={icono}
            mes={mes}
            diaSemana={diaSemana}
            diaNumero={diaNumero}
            anio={anio}
            hora={horaFormateada}
            lugar={data!.lugar}
            ctaTexto="¿Cómo llegar?"
            ctaHref={mapsLink}
          />
        );
      })}
    </section>
  );
};