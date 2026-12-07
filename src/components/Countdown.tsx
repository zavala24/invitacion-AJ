import React, { useState, useEffect } from 'react';
import type { InvitacionConfig } from '../types/invitacion';

interface CountdownProps {
  general: InvitacionConfig['general'];
  tema: InvitacionConfig['tema'];
}

export const Countdown: React.FC<CountdownProps> = ({ general, tema }) => {
  // Parseo dinámico de la fecha de evento desde general.fechaIso (ej. "2026-11-15T16:00:00")
  const dateObj = new Date(general.fechaIso);
  const targetDate = dateObj.getTime();

  // Formateadores locales en español
  const mes = new Intl.DateTimeFormat('es-ES', { month: 'long' }).format(dateObj);
  const diaSemana = new Intl.DateTimeFormat('es-ES', { weekday: 'long' }).format(dateObj);
  const diaNumero = dateObj.getDate();
  const anio = dateObj.getFullYear();

  const [timeLeft, setTimeLeft] = useState({
    dias: '00',
    horas: '00',
    minutos: '00',
    segundos: '00',
  });

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference > 0) {
        const d = Math.floor(difference / (1000 * 60 * 60 * 24));
        const h = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const m = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const s = Math.floor((difference % (1000 * 60)) / 1000);

        setTimeLeft({
          dias: d < 10 ? `0${d}` : `${d}`,
          horas: h < 10 ? `0${h}` : `${h}`,
          minutos: m < 10 ? `0${m}` : `${m}`,
          segundos: s < 10 ? `0${s}` : `${s}`,
        });
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [targetDate]);

  const azulMarino = tema.primary || '#31496a';

  return (
    <section 
      className="relative w-full text-center pt-8 pb-12 px-4 my-2 overflow-hidden select-none bg-cover bg-center bg-no-repeat" 
      style={{ backgroundImage: "url('/CVFondo.png')" }}
    >
      {/* CONTENIDO PRINCIPAL SOBREPUESTO */}
      <div className="relative z-10 max-w-md mx-auto space-y-7">

        {/* ENCABEZADO Y FECHA DINÁMICA */}
        <div className="space-y-3">
          <p className="text-[11px] sm:text-xs font-bold tracking-[0.3em] uppercase text-[#d9a362]">
            LOS ESPERAMOS:
          </p>

          {/* MES DINÁMICO */}
          <h2 
            className="text-3xl sm:text-4xl font-bold tracking-[0.25em] uppercase py-1 drop-shadow-xs"
            style={{ 
              color: azulMarino, 
              fontFamily: '"Cormorant Garamond", "Playfair Display", serif' 
            }}
          >
            {mes}
          </h2>

          {/* DÍA DE LA SEMANA, NÚMERO Y AÑO DINÁMICOS COMPACTADOS */}
          <div className="flex items-center justify-center gap-1.5 sm:gap-2.5 pt-1">
            <div className="flex items-center gap-1.5">
              <span className="text-xs sm:text-sm font-bold tracking-widest uppercase text-[#d9a362]">
                {diaSemana}
              </span>
              <span className="h-[1px] w-3 sm:w-5 bg-[#d9a362]/60" />
            </div>

            <span 
              className="text-4xl sm:text-5xl font-normal px-1.5 text-[#31496a] leading-none"
              style={{ fontFamily: '"Cormorant Garamond", serif' }}
            >
              {diaNumero}
            </span>

            <div className="flex items-center gap-1.5">
              <span className="h-[1px] w-3 sm:w-5 bg-[#d9a362]/60" />
              <span className="text-xs sm:text-sm font-bold tracking-widest uppercase text-[#d9a362]">
                {anio}
              </span>
            </div>
          </div>
        </div>

        {/* SUBTÍTULO "FALTA MUY POCO" CON LÍNEAS MÁS CORTAS */}
        <div className="flex items-center justify-center gap-2.5 pt-1">
          <span className="h-[1px] w-5 sm:w-8 bg-[#d9a362]/60" />
          <span className="text-[10px] sm:text-xs font-bold tracking-[0.25em] uppercase text-[#d9a362]">
            Falta muy poco
          </span>
          <span className="h-[1px] w-5 sm:w-8 bg-[#d9a362]/60" />
        </div>

        {/* TARJETAS DEL CONTADOR */}
        <div className="grid grid-cols-4 gap-2.5 sm:gap-3.5 pt-1">
          {[
            { label: 'DÍAS', value: timeLeft.dias },
            { label: 'HORAS', value: timeLeft.horas },
            { label: 'MINUTOS', value: timeLeft.minutos },
            { label: 'SEGUNDOS', value: timeLeft.segundos },
          ].map((item, idx) => (
            <div
              key={idx}
              className="flex flex-col items-center justify-center py-3.5 sm:py-4 px-1 rounded-2xl bg-white/85 backdrop-blur-md border border-[#d9a362]/40 shadow-lg shadow-[#31496a]/5 transition-transform duration-300 hover:scale-105"
            >
              <span 
                className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#31496a] leading-none"
                style={{ fontFamily: '"Cormorant Garamond", serif' }}
              >
                {item.value}
              </span>
              <span className="text-[8px] sm:text-[10px] font-bold tracking-widest text-[#d9a362] uppercase mt-1.5">
                {item.label}
              </span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};