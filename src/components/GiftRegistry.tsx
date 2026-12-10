import React, { useState } from 'react';
import type { InvitacionConfig } from '../types/invitacion';

interface GiftRegistryProps {
  regalos?: InvitacionConfig['regalos'];
  tema: InvitacionConfig['tema'];
}

const RegaloIcono = ({ color }: { color: string }) => (
  <svg
    viewBox="0 0 64 64"
    className="w-12 h-12 mx-auto"
    fill="none"
    aria-hidden="true"
  >
    <rect
      x="14"
      y="26"
      width="36"
      height="26"
      rx="3"
      stroke={color}
      strokeWidth="1.7"
    />
    <rect
      x="11"
      y="20"
      width="42"
      height="7"
      rx="2"
      stroke={color}
      strokeWidth="1.7"
    />
    <line
      x1="32"
      y1="20"
      x2="32"
      y2="52"
      stroke={color}
      strokeWidth="1.7"
    />
    <path
      d="M32 20 C27 20 22 17 22 13.5 C22 11 24.5 9.5 27 10.5 C29.5 11.5 31.5 15.5 32 20 Z"
      stroke={color}
      strokeWidth="1.6"
      fill="none"
    />
    <path
      d="M32 20 C37 20 42 17 42 13.5 C42 11 39.5 9.5 37 10.5 C34.5 11.5 32.5 15.5 32 20 Z"
      stroke={color}
      strokeWidth="1.6"
      fill="none"
    />
  </svg>
);

export const GiftRegistry: React.FC<GiftRegistryProps> = ({ regalos, tema }) => {
  const [abierto, setAbierto] = useState(false);
  const [copiadoId, setCopiadoId] = useState<string | null>(null);

  const fuenteElegante = `"${tema.fuenteElegante}", "Playfair Display", serif`;
  const colorChampagne = tema.accent;
  const colorTexto = tema.text;
  const colorBoton = '#a69374';

  const banco = regalos?.banco;
  const tiendas = regalos?.tiendas || [];

  const copiarTexto = (texto: string, id: string) => {
    navigator.clipboard?.writeText(texto);
    setCopiadoId(id);
    setTimeout(() => setCopiadoId(null), 2200);
  };

  return (
    <section
      className="relative w-full min-h-[580px] flex items-center justify-center py-24 px-6 overflow-hidden select-none"
      style={{ backgroundColor: '#f6f3ea' }}
    >
      <div className="relative z-10 w-full max-w-md mx-auto text-center flex flex-col items-center justify-center space-y-7">
        <h2
          className="text-4xl sm:text-5xl font-normal tracking-wide leading-tight"
          style={{
            color: colorTexto,
            fontFamily: fuenteElegante,
          }}
        >
          Regalos
        </h2>

        <p
          className="text-lg sm:text-xl italic leading-relaxed max-w-[260px]"
          style={{
            color: colorChampagne,
            fontFamily: fuenteElegante,
          }}
        >
          Si quieres darnos algo más que tu hermosa presencia...
        </p>

        <div className="py-3">
          <RegaloIcono color={colorChampagne} />
        </div>

        <div className="pt-1 w-full flex flex-col items-center">
          <button
            type="button"
            onClick={() => setAbierto((prev) => !prev)}
            className="inline-flex items-center justify-center w-full max-w-[240px] py-3 px-6 rounded-xl text-sm sm:text-base font-normal text-[#f7f4eb] shadow-md transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
            style={{
              backgroundColor: colorBoton,
              fontFamily: fuenteElegante,
            }}
          >
            {abierto ? 'Ocultar' : 'Ver más'}
          </button>
        </div>

        {abierto && (
          <div
            className="mt-2 w-full rounded-2xl p-4 text-center border bg-[#f7f4eb] shadow-sm space-y-3"
            style={{
              borderColor: `${colorChampagne}77`,
              color: colorTexto,
              fontFamily: fuenteElegante,
            }}
          >
            {banco && (banco.banco || banco.clabe) && (
              <div className="space-y-1.5">
                <p
                  className="text-xs uppercase tracking-[0.2em]"
                  style={{ color: colorChampagne }}
                >
                  Transferencia
                </p>
                {banco.banco && (
                  <p className="text-base font-normal">{banco.banco}</p>
                )}
                {banco.titular && (
                  <p className="text-sm opacity-85">{banco.titular}</p>
                )}
                {banco.clabe && (
                  <div className="pt-1 flex flex-col items-center gap-2">
                    <span className="font-mono text-xs sm:text-sm select-all tracking-wider break-all">
                      {banco.clabe}
                    </span>
                    <button
                      type="button"
                      onClick={() => copiarTexto(banco.clabe, 'clabe')}
                      className="text-xs px-3 py-1 rounded-lg text-[#f7f4eb] cursor-pointer transition-transform active:scale-95"
                      style={{ backgroundColor: colorBoton }}
                    >
                      {copiadoId === 'clabe' ? '¡Copiado!' : 'Copiar'}
                    </button>
                  </div>
                )}
              </div>
            )}

            {tiendas.length > 0 && (
              <div
                className="pt-3 border-t space-y-2"
                style={{ borderColor: `${colorChampagne}55` }}
              >
                <p
                  className="text-xs uppercase tracking-[0.2em]"
                  style={{ color: colorChampagne }}
                >
                  Mesa de regalos
                </p>
                <div className="flex flex-col gap-2">
                  {tiendas.map((tienda, idx) => (
                    <a
                      key={`${tienda.nombre}-${idx}`}
                      href={tienda.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-2 px-3 rounded-xl border text-sm transition-colors hover:opacity-80"
                      style={{ borderColor: `${colorChampagne}77` }}
                    >
                      {tienda.nombre}
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
};