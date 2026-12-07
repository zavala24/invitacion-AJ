import React from 'react';
import type { InvitacionConfig } from '../types/invitacion';

interface ParentsProps {
  padres?: InvitacionConfig['padres'];
  tema: InvitacionConfig['tema'];
}

export const ParentsAndGodparents: React.FC<ParentsProps> = ({ padres, tema }) => {
  const azulMarino = tema.primary || '#31496a';

  if (!padres) return null;

  return (
    <section className="relative w-full text-center pt-2 pb-8 px-4 my-2 overflow-hidden select-none">
      <div className="relative z-10 max-w-md mx-auto space-y-6">
        
        {/* SECCIÓN DE MADRE / PADRES */}
        <div className="space-y-3">
          <p className="text-xs sm:text-sm font-semibold tracking-wider text-[#d9a362] italic">
            {padres.frasePadres || 'Con la bendición de Dios y en compañía de mi madre:'}
          </p>

          <h3 
            className="text-2xl sm:text-3xl font-bold tracking-wide uppercase drop-shadow-xs"
            style={{ 
              color: azulMarino, 
              fontFamily: '"Cormorant Garamond", "Playfair Display", serif' 
            }}
          >
            {padres.mama}
            {padres.papa ? ` y ${padres.papa}` : ''}
          </h3>
        </div>

        {/* FLOR / SEPARADOR DECORATIVO */}
        <div className="flex items-center justify-center gap-3">
          <span className="h-[1px] w-12 bg-[#d9a362]/40" />
          <span className="w-2 h-2 rotate-45 border border-[#d9a362] bg-[#d9a362]/30" />
          <span className="h-[1px] w-12 bg-[#d9a362]/40" />
        </div>

        {/* SECCIÓN DE PADRINOS (SI APLICA) */}
        {padres.padrinos && padres.padrinos.length > 0 && (
          <div className="space-y-4 pt-2">
            {padres.padrinos.map((grupo, idx) => (
              <div key={idx} className="space-y-1.5">
                <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#d9a362]">
                  {grupo.titulo || 'Mis Padrinos:'}
                </p>
                {grupo.nombres.map((nombre, nIdx) => (
                  <p 
                    key={nIdx}
                    className="text-lg sm:text-xl font-medium text-slate-800 tracking-wide"
                    style={{ fontFamily: '"Cormorant Garamond", serif' }}
                  >
                    {nombre}
                  </p>
                ))}
              </div>
            ))}
          </div>
        )}

      </div>
    </section>
  );
};