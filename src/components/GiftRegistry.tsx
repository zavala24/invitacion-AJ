import React, { useState } from 'react';
import type { InvitacionConfig } from '../types/invitacion';

interface GiftRegistryProps {
  regalos?: InvitacionConfig['regalos'];
  tema: InvitacionConfig['tema'];
}

export const GiftRegistry: React.FC<GiftRegistryProps> = ({ regalos, tema }) => {
  const azulMarino = tema?.primary || '#31496a';
  const doradoHex = '#d9a362';

  const [copiadoIndex, setCopiadoIndex] = useState<string | null>(null);

  const copiarTexto = (texto: string, id: string) => {
    navigator.clipboard.writeText(texto);
    setCopiadoIndex(id);
    setTimeout(() => setCopiadoIndex(null), 2500);
  };

  const tiendas = regalos?.tiendas || [];

  return (
    <section className="relative w-full text-center py-6 px-4 my-4 overflow-hidden select-none">
      
      {/* Respaldo para la fuente caligráfica */}
      <style>
        {`@import url('https://fonts.googleapis.com/css2?family=Alex+Brush&display=swap');`}
      </style>

      <div className="relative z-10 max-w-md mx-auto space-y-6">
        
        {/* ÍCONO DE REGALO EN CÍRCULO CON ELEVACIÓN */}
        <div className="flex justify-center">
          <div 
            className="w-16 h-16 rounded-full flex items-center justify-center border-2 shadow-md bg-white transition-transform duration-300 hover:scale-105"
            style={{ borderColor: doradoHex, color: azulMarino }}
          >
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 11.25v8.25a1.5 1.5 0 01-1.5 1.5H4.5a1.5 1.5 0 01-1.5-1.5v-8.25M12 4.875A2.625 2.625 0 109.375 7.5H12m0-2.625A2.625 2.625 0 1114.625 7.5H12m0 0V21m-9.75-13.5h19.5" />
            </svg>
          </div>
        </div>

        {/* TÍTULO DE SECCIÓN (EN AZUL MARINO CON LÍNEAS DORADAS) */}
        <div className="flex items-center justify-center gap-3 w-full">
          <span className="h-[1px] w-10 sm:w-16" style={{ backgroundColor: `${doradoHex}88` }} />
          <h2 
            className="font-heading text-xs sm:text-sm font-semibold tracking-[0.25em] uppercase"
            style={{ color: azulMarino }}
          >
            {tiendas.length > 0 ? "Mesa de Regalos" : "Sugerencia de Regalo"}
          </h2>
          <span className="h-[1px] w-10 sm:w-16" style={{ backgroundColor: `${doradoHex}88` }} />
        </div>

        {/* FRASE ADICIONAL */}
        <p 
          className="font-heading text-sm sm:text-base italic text-slate-600 px-4 leading-relaxed"
          style={{ fontFamily: tema?.fuenteElegante }}
        >
          "Su presencia es nuestro mejor regalo. Si desean hacernos un detalle, ponemos a su disposición las siguientes opciones:"
        </p>

        {/* BLOQUE PREMIUM: TARJETA PRINCIPAL EN AZUL MARINO CON EFECTO GLASSMORPHISM */}
        <div 
          className="relative overflow-hidden rounded-3xl p-6 sm:p-7 text-left border shadow-xl transition-all duration-300 space-y-6"
          style={{ 
            background: `linear-gradient(135deg, ${azulMarino} 0%, #1e2f47 100%)`,
            borderColor: `${doradoHex}aa`,
            boxShadow: `0 10px 30px -5px ${doradoHex}33`
          }}
        >
          {/* Círculos abstractos decorativos de fondo */}
          <div 
            className="absolute -right-8 -bottom-8 w-36 h-36 rounded-full opacity-10 pointer-events-none"
            style={{ backgroundColor: doradoHex }}
          />
          <div 
            className="absolute -left-6 -top-6 w-24 h-24 rounded-full opacity-10 pointer-events-none"
            style={{ backgroundColor: doradoHex }}
          />

          {/* OPCIÓN 1: TRANSFERENCIA */}
          <div className="flex items-center pb-4 border-b border-white/15">
            <div className="pr-4 text-[#d9a362]">
              <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 21L3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5" />
              </svg>
            </div>
            <div className="w-[2px] h-8 bg-white/20 mx-3" />
            <div className="flex-1">
              <span className="font-heading font-bold text-xs sm:text-sm tracking-wider text-white uppercase">
                Transferencia
              </span>
            </div>
          </div>

          {/* OPCIÓN 2: TARJETA / BANCOS (SPIN Y BBVA) */}
          <div className="flex items-start pb-4 border-b border-white/15">
            <div className="pr-4 pt-1 text-[#d9a362]">
              <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25v10.5A2.25 2.25 0 004.5 19.5z" />
              </svg>
            </div>
            <div className="w-[2px] self-stretch bg-white/20 mx-3 my-1" />
            
            <div className="flex-1 space-y-3">
              {/* Spin de Oxxo */}
              <div>
                <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#f3e0b5]">
                  <span className="w-1.5 h-1.5 rounded-sm rotate-45 inline-block" style={{ backgroundColor: doradoHex }} />
                  SPIN DE OXXO
                </div>
                <div className="flex items-center justify-between pt-0.5">
                  <span className="font-mono text-xs sm:text-sm text-white/95 select-all tracking-wider">
                    728969000007065539
                  </span>
                  <button 
                    onClick={() => copiarTexto("728969000007065539", 'spin')}
                    className="text-[10px] font-bold px-2.5 py-1 rounded-md transition-all cursor-pointer shadow-sm"
                    style={{ backgroundColor: doradoHex, color: '#0f2042' }}
                  >
                    {copiadoIndex === 'spin' ? "¡Copiado!" : "Copiar"}
                  </button>
                </div>
              </div>

              <div className="border-t border-white/10 my-2" />

              {/* BBVA */}
              <div>
                <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#f3e0b5]">
                  <span className="w-1.5 h-1.5 rounded-sm rotate-45 inline-block" style={{ backgroundColor: doradoHex }} />
                  BBVA
                </div>
                <div className="flex items-center justify-between pt-0.5">
                  <span className="font-mono text-xs sm:text-sm text-white/95 select-all tracking-wider">
                    4152314068503351
                  </span>
                  <button 
                    onClick={() => copiarTexto("4152314068503351", 'bbva')}
                    className="text-[10px] font-bold px-2.5 py-1 rounded-md transition-all cursor-pointer shadow-sm"
                    style={{ backgroundColor: doradoHex, color: '#0f2042' }}
                  >
                    {copiadoIndex === 'bbva' ? "¡Copiado!" : "Copiar"}
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* OPCIÓN 3: EFECTIVO */}
          <div className="flex items-center">
            <div className="pr-4 text-[#d9a362]">
              <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div className="w-[2px] h-8 bg-white/20 mx-3" />
            <div className="flex-1">
              <span className="font-heading font-bold text-xs sm:text-sm tracking-wider text-white uppercase">
                Efectivo
              </span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};