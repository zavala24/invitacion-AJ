import React from 'react';
import type { InvitacionConfig } from '../types/invitacion';

interface CanvaHeroProps {
  config: InvitacionConfig;
}

export const CanvaHero: React.FC<CanvaHeroProps> = ({ config }) => {
  const { general, padres } = config;

  // Nombres de la mamá y el papá
  const mamaNombre = padres?.mama?.trim();
  const papaNombre = padres?.papa?.trim();

  // Frase por defecto adaptada a si hay 1 o 2 padres
  const fraseDefault = (mamaNombre && papaNombre)
    ? 'Con la bendición de Dios y el amor de mis padres:'
    : 'Con la bendición de Dios y en compañía de mi madre:';

  const fraseBendicion = padres?.frasePadres || fraseDefault;

  return (
    <div className="relative w-full min-h-[640px] overflow-hidden flex flex-col justify-end p-6 text-center select-none">
      
      {/* 1. IMAGEN PRINCIPAL COMPLETA DISEÑADA EN CANVA */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat z-0"
        style={{ backgroundImage: `url('/mainTemplateXV.png')` }}
      />

      {/* 2. SOMBRA GRADUAL INFERIOR PARA LECTURA DE TEXTOS */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/15 via-transparent via-50% to-black/80 z-10 pointer-events-none" />

      {/* --- BLOQUE ALINEADO Y CENTRADO DE TEXTOS (Z-20) --- */}
      <div className="relative z-20 pb-4 flex flex-col items-center justify-center animate-fade-in w-full space-y-2">
        
        {/* NOMBRE DE LA QUINCEAÑERA */}
        <h1 
          className="text-3xl sm:text-4xl md:text-5xl text-white tracking-widest uppercase font-light drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)] pl-2"
        >
          {general?.nombre || 'GISEL'}
        </h1>

        {/* "Mis" */}
        <span className="font-heading text-2xl sm:text-3xl text-white/90 tracking-widest font-light drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
          Mis
        </span>

        {/* "XV" GIGANTE */}
        <span className="font-heading text-6xl sm:text-7xl text-white/95 tracking-wider font-extralight drop-shadow-[0_4px_16px_rgba(0,0,0,0.8)]">
          XV
        </span>

        {/* LÍNEA DECORATIVA INTERMEDIA */}
        <div className="flex justify-center items-center gap-3 w-28 py-1 opacity-80">
          <span className="h-[1px] w-full bg-[#d9a362]" />
          <span className="w-1.5 h-1.5 rotate-45 bg-[#d9a362]" />
          <span className="h-[1px] w-full bg-[#d9a362]" />
        </div>

        {/* BENDICIÓN Y NOMBRES DE LOS PADRES */}
        <div className="pt-2 px-4 max-w-md mx-auto space-y-1.5">
          <p className="text-xs sm:text-sm font-light italic text-white/90 drop-shadow-md">
            {fraseBendicion}
          </p>

          <div 
            className="flex flex-col items-center justify-center space-y-0.5 text-[#f3e0b5] drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]"
            style={{ fontFamily: '"Cormorant Garamond", "Playfair Display", serif' }}
          >
            {/* Si están ambos padres */}
            {mamaNombre && papaNombre ? (
              <>
                <span className="text-lg sm:text-2xl font-semibold tracking-wider uppercase">
                  {mamaNombre}
                </span>
                <span className="text-xs sm:text-sm italic font-light text-[#d9a362] opacity-90 my-[-2px]">
                  &
                </span>
                <span className="text-lg sm:text-2xl font-semibold tracking-wider uppercase">
                  {papaNombre}
                </span>
              </>
            ) : (
              /* Si solo hay un papá/mamá definido */
              <span className="text-xl sm:text-2xl font-semibold tracking-wide uppercase">
                {mamaNombre || papaNombre || 'Lumi Flores Lara'}
              </span>
            )}
          </div>
        </div>

      </div>

    </div>
  );
};