import React from 'react';
import type { InvitacionConfig } from '../types/invitacion';

export interface ParchmentCardProps {
  titulo: string;
  tema: InvitacionConfig['tema'];
  icono: React.ReactNode;
  mes?: string;
  diaSemana?: string;
  diaNumero?: string | number;
  anio?: string | number;
  hora?: string;
  lugar?: string;
  descripcion?: string;
  ctaTexto?: string;
  ctaHref?: string;
  children?: React.ReactNode;
}

export const ParchmentCard: React.FC<ParchmentCardProps> = ({
  titulo,
  tema,
  icono,
  mes,
  diaSemana,
  diaNumero,
  anio,
  hora,
  lugar,
  descripcion,
  ctaTexto,
  ctaHref,
  children,
}) => {
  const fuenteElegante = `"${tema.fuenteElegante}", "Playfair Display", serif`;
  const colorChampagne = tema.accent || '#d9a362';
  const colorTextoOscuro = tema.text || '#1e293b';

  const tieneBloqueFecha = Boolean(mes || diaSemana || diaNumero || anio || hora);

  return (
    <div className="relative z-10 w-full max-w-[295px] mx-auto rounded-3xl bg-[#f7f4eb] shadow-2xl overflow-hidden text-center border border-white/60">
      {/* Encabezado: ícono y título */}
      <div className="pt-6 pb-5 px-5 flex flex-col items-center">
        <div className="mb-2 flex items-center justify-center">{icono}</div>

        <h2
          className="text-2xl sm:text-3xl font-normal tracking-[0.14em] uppercase"
          style={{
            color: colorChampagne,
            fontFamily: fuenteElegante,
          }}
        >
          {titulo}
        </h2>
      </div>

      {/* Línea divisoria interna de la tarjeta */}
      <div className="w-full h-[1px] bg-[#cbbca0]/60" />

      {/* Cuerpo */}
      <div className="pt-5 pb-7 px-5 flex flex-col items-center space-y-4">
        {tieneBloqueFecha && (
          <>
            {mes && (
              <p
                className="text-sm sm:text-base font-normal tracking-[0.26em] uppercase"
                style={{
                  color: colorTextoOscuro,
                  fontFamily: fuenteElegante,
                }}
              >
                {mes}
              </p>
            )}

            <div className="grid grid-cols-3 items-center w-full gap-1.5">
              <div className="flex flex-col items-center">
                {diaSemana && (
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
                )}
              </div>

              <div className="flex flex-col items-center justify-center">
                {diaNumero !== undefined && (
                  <span
                    className="text-4xl sm:text-5xl font-normal leading-none tabular-nums"
                    style={{
                      color: colorTextoOscuro,
                      fontFamily: fuenteElegante,
                    }}
                  >
                    {diaNumero}
                  </span>
                )}
                {anio !== undefined && (
                  <span
                    className="text-base sm:text-lg font-normal tracking-[0.14em] mt-1 tabular-nums"
                    style={{
                      color: colorTextoOscuro,
                      fontFamily: fuenteElegante,
                    }}
                  >
                    {anio}
                  </span>
                )}
              </div>

              <div className="flex flex-col items-center">
                {hora && (
                  <span
                    className="text-xs sm:text-sm font-normal tracking-[0.1em] uppercase pb-1 w-full border-b tabular-nums"
                    style={{
                      color: colorTextoOscuro,
                      borderColor: colorChampagne,
                      fontFamily: fuenteElegante,
                    }}
                  >
                    {hora}
                  </span>
                )}
              </div>
            </div>
          </>
        )}

        {lugar && (
          <p
            className="text-base sm:text-lg font-normal pt-0.5 leading-snug"
            style={{
              color: colorTextoOscuro,
              fontFamily: fuenteElegante,
            }}
          >
            {lugar}
          </p>
        )}

        {descripcion && (
          <p
            className="text-sm sm:text-base font-normal leading-relaxed"
            style={{
              color: colorTextoOscuro,
              fontFamily: fuenteElegante,
            }}
          >
            {descripcion}
          </p>
        )}

        {children}

        {ctaTexto && ctaHref && (
          <a
            href={ctaHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center w-4/5 py-2.5 px-5 rounded-xl text-sm sm:text-base font-normal text-[#f7f4eb] shadow-md transition-transform duration-200 hover:scale-[1.02] active:scale-[0.99]"
            style={{
              backgroundColor: '#a69374',
              fontFamily: fuenteElegante,
            }}
          >
            {ctaTexto}
          </a>
        )}
      </div>
    </div>
  );
};