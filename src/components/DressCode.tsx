import React from 'react';
import type { InvitacionConfig } from '../types/invitacion';

interface DressCodeProps {
  dressCode: InvitacionConfig['dressCode'];
  tema: InvitacionConfig['tema'];
}

export const DressCode: React.FC<DressCodeProps> = ({ dressCode, tema }) => {
  const doradoHex = '#d9a362';
  const azulMarino = tema.primary || '#31496a';

  return (
    <section className="relative w-full text-center pt-2 pb-10 px-4 my-2 overflow-hidden select-none">
      <div className="relative z-10 max-w-md mx-auto space-y-6">
        
        {/* ÍCONO ILUSTRATIVO DE VESTIMENTA EN CÍRCULO CON BORDE DORADO */}
        <div className="flex justify-center">
          <div 
            className="w-16 h-16 rounded-full flex items-center justify-center border-2 shadow-sm bg-white/80 backdrop-blur-sm transition-transform duration-300 hover:scale-105"
            style={{ borderColor: doradoHex, color: azulMarino }}
          >
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
            </svg>
          </div>
        </div>

        {/* ENCABEZADO Y LÍNEAS DECORATIVAS */}
        <div className="flex items-center justify-center gap-3 w-full">
          <span className="h-[1px] w-10 sm:w-14" style={{ backgroundColor: `${doradoHex}88` }} />
          <h2 
            className="font-heading text-xs sm:text-sm font-semibold tracking-[0.25em] uppercase"
            style={{ color: azulMarino }}
          >
            CÓDIGO DE VESTIMENTA
          </h2>
          <span className="h-[1px] w-10 sm:w-14" style={{ backgroundColor: `${doradoHex}88` }} />
        </div>

        {/* TIPO DE VESTIMENTA DESTACADO */}
        <h3 
          className="text-2xl sm:text-3xl font-bold tracking-[0.15em] uppercase drop-shadow-xs"
          style={{ 
            color: azulMarino, 
            fontFamily: '"Cormorant Garamond", "Playfair Display", serif' 
          }}
        >
          {dressCode.tipo || 'FORMAL / ELEGANTE'}
        </h3>

        {/* TARJETA GLASSMORPHISM CON LA NOTA DE COLORES RESERVADOS Y FAMILIA */}
        <div 
          className="p-5 rounded-2xl bg-white/85 backdrop-blur-md border shadow-lg shadow-[#31496a]/5 space-y-4 text-center"
          style={{ borderColor: `${doradoHex}55` }}
        >
          <div className="space-y-1">
            <span className="text-[10px] sm:text-xs font-bold tracking-[0.2em] uppercase text-[#d9a362]">
              RESERVACIÓN DE COLORES
            </span>
            <p className="text-xs sm:text-sm text-slate-700 font-light leading-relaxed pt-1">
              Les pedimos amablemente considerar la siguiente paleta para acompañarnos en esta noche tan especial:
            </p>
          </div>

          {/* PALETA DE INDICACIÓN VISUAL DE COLORES */}
          <div className="grid grid-cols-2 gap-3 pt-1">
            {/* OPCIÓN FAMILIA */}
            <div className="flex flex-col items-center p-3 rounded-xl bg-slate-900/5 border border-slate-200">
              <span className="w-5 h-5 rounded-full bg-black shadow-xs mb-1.5 border border-slate-300" />
              <span className="text-[10px] font-bold tracking-wider text-slate-800 uppercase">
                FAMILIA
              </span>
              <span className="text-[9px] text-slate-500 font-medium uppercase mt-0.5">
                Vestimenta en Negro
              </span>
            </div>

            {/* OPCIÓN QUINCEAÑERA */}
            <div className="flex flex-col items-center p-3 rounded-xl bg-[#31496a]/5 border border-[#31496a]/20">
              <span className="w-5 h-5 rounded-full bg-[#31496a] shadow-xs mb-1.5 border border-[#d9a362]" />
              <span className="text-[10px] font-bold tracking-wider text-[#31496a] uppercase">
                EXCLUSIVO XV
              </span>
              <span className="text-[9px] text-slate-500 font-medium uppercase mt-0.5">
                Azul y sus tonalidades
              </span>
            </div>
          </div>

          {/* NOTA ACLARATORIA FINAL */}
          <p className="text-[11px] italic text-slate-500 pt-1 border-t border-slate-100">
            "Agradecemos su apoyo para lucir juntos en las fotos de recuerdo."
          </p>
        </div>

      </div>
    </section>
  );
};