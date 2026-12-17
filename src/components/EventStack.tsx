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

const TAMANO_ICONO_TARJETA = 'w-32 h-20';
const TAMANO_ICONO_IGLESIA = 'w-36 h-24';

interface IconoImagenProps {
  src: string;
  alt: string;
  className?: string;
}

const IconoImagen = ({
  src,
  alt,
  className = TAMANO_ICONO_TARJETA,
}: IconoImagenProps) => (
  <img
    src={src}
    alt={alt}
    className={`${className} object-contain drop-shadow-sm select-none mx-auto`}
    loading="lazy"
  />
);

export const EventStack: React.FC<EventStackProps> = ({
  general,
  ceremonia,
  ceremoniaCivil,
  recepcion,
  tema,
}) => {
  const rutaIglesia = tema?.iconos?.iglesia || '/iconos/IglesiaIcon.png';
  const rutaAnillos = tema?.iconos?.anillos || '/iconos/AnillosIcon.png';
  const rutaCopas = tema?.iconos?.copas || '/iconos/CopasIcon.png';

  const eventos = [
    {
      key: 'ceremonia',
      titulo: 'CEREMONIA',
      data: ceremonia,
      icono: (
        <IconoImagen
          src={rutaIglesia}
          alt="Iglesia de la ceremonia"
          className={TAMANO_ICONO_IGLESIA}
        />
      ),
    },
    {
      key: 'civil',
      titulo: 'CEREMONIA CIVIL',
      data: ceremoniaCivil,
      icono: (
        <IconoImagen
          src={rutaAnillos}
          alt="Anillos de ceremonia civil"
          className={TAMANO_ICONO_TARJETA}
        />
      ),
    },
    {
      key: 'celebracion',
      titulo: 'CELEBRACIÓN',
      data: recepcion,
      icono: (
        <IconoImagen
          src={rutaCopas}
          alt="Copas de celebración"
          className={TAMANO_ICONO_TARJETA}
        />
      ),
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