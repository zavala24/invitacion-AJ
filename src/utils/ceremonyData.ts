import type { InvitacionConfig } from '../types/invitacion';

export interface CeremonyDetailsData {
  mes: string;
  diaSemana: string;
  diaNumero: number;
  anio: number;
  horaFormateada: string;
  mapsLink: string;
}

export function buildCeremonyData(
  general: InvitacionConfig['general'] | undefined,
  ceremonia: NonNullable<InvitacionConfig['ceremonia']>
): CeremonyDetailsData {
  const fechaObj = general?.fechaIso
    ? new Date(general.fechaIso)
    : new Date('2027-04-24T17:00:00');

  const mes = new Intl.DateTimeFormat('es-MX', { month: 'long' })
    .format(fechaObj)
    .toUpperCase();
  const diaSemana = new Intl.DateTimeFormat('es-MX', { weekday: 'long' })
    .format(fechaObj)
    .toUpperCase();
  const diaNumero = fechaObj.getDate();
  const anio = fechaObj.getFullYear();

  const horaFormateada =
    ceremonia.hora ||
    new Intl.DateTimeFormat('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    }).format(fechaObj);

  const mapsLink =
    ceremonia.googleMapsUrl ||
    (ceremonia.direccion
      ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
          `${ceremonia.lugar} ${ceremonia.direccion}`
        )}`
      : '#');

  return {
    mes,
    diaSemana,
    diaNumero,
    anio,
    horaFormateada,
    mapsLink,
  };
}