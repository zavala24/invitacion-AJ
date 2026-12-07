import React from 'react';
import type { InvitacionConfig } from '../types/invitacion';

interface ItineraryProps {
  tema: InvitacionConfig['tema'];
}

// Lista de eventos del itinerario exacta a tu plantilla
const itinerarioEventos = [
  {
    hora: '9:00',
    periodo: 'P M',
    titulo: 'RECEPCIÓN',
    descripcion: 'Llegada de nuestros invitados',
    icono: (
      // Copas
      <svg className="w-5 h-5 sm:w-6 sm:h-6 text-[#d9a362]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 17L9 20m0 0h6m-6 0h.01M15 17l.75 3M8.25 3h7.5M12 3v14m-5.25-9a5.25 5.25 0 0010.5 0v-5H6.75v5z" />
      </svg>
    ),
    adorno: '♡',
  },
  {
    hora: '9:15',
    periodo: 'P M',
    titulo: 'VALS',
    descripcion: 'El momento especial de Lía',
    icono: (
      // Corona / Tiara
      <svg className="w-5 h-5 sm:w-6 sm:h-6 text-[#d9a362]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3l2.5 5.5L20 6l-2.5 10.5H6.5L4 6l5.5 2.5L12 3z" />
      </svg>
    ),
    adorno: '♡',
  },
  {
    hora: '9:30',
    periodo: 'P M',
    titulo: 'SESIÓN DE FOTOS',
    descripcion: 'Con familia y amigos',
    icono: (
      // Cámara de fotos
      <svg className="w-5 h-5 sm:w-6 sm:h-6 text-[#d9a362]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M6.827 6.175A2.31 2.31 0 015.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 00-1.134-.175 2.31 2.31 0 01-1.64-1.055l-.822-1.316A2.192 2.192 0 0014.53 3.75h-5.06c-.66 0-1.282.327-1.64 1.055l-.822 1.316z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 12.75a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0zM18.75 10.5h.008v.008h-.008V10.5z" />
      </svg>
    ),
    adorno: '✦',
  },
  {
    hora: '9:45',
    periodo: 'P M',
    titulo: 'FIESTA',
    descripcion: '¡A bailar y celebrar!',
    icono: (
      // Esfera de disco / Fiesta
      <svg className="w-5 h-5 sm:w-6 sm:h-6 text-[#d9a362]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9 9 0 100-18 9 9 0 000 18zM12 3v18M3 12h18M5.636 5.636l12.728 12.728M18.364 5.636L5.636 18.364" />
      </svg>
    ),
    adorno: '♫',
  },
  {
    hora: '10:00',
    periodo: 'P M',
    titulo: 'CENA',
    descripcion: 'Disfrutemos juntos este momento\nLa música continúa con nuestro DJ',
    icono: (
      // Cubiertos
      <svg className="w-5 h-5 sm:w-6 sm:h-6 text-[#d9a362]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 21V3m0 0l-3 3m3-3l3 3M6 8v13M18 8v13" />
      </svg>
    ),
    adorno: '♡',
  },
  {
    hora: '10:45',
    periodo: 'P M',
    titulo: 'SEGUIMOS DE FIESTA',
    descripcion: 'DJ • Baile • Música • Diversión',
    icono: (
      // Música
      <svg className="w-5 h-5 sm:w-6 sm:h-6 text-[#d9a362]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 9l10.5-3m0 0v12m0-12L9 12m0 0v9m0-9L21 6" />
      </svg>
    ),
    adorno: '♫',
  },
  {
    hora: '2:00',
    periodo: 'A M',
    titulo: 'FIN DE LA CELEBRACIÓN',
    descripcion: 'Gracias por ser parte de esta\nnoche tan especial',
    icono: (
      // Fuegos artificiales / Destellos
      <svg className="w-5 h-5 sm:w-6 sm:h-6 text-[#d9a362]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v3m0 12v3m9-9h-3M6 12H3m15.364-6.364l-2.121 2.121M7.757 16.243l-2.121 2.121m12.728 0l-2.121-2.121M7.757 7.757L5.636 5.636M12 8a4 4 0 100 8 4 4 0 000-8z" />
      </svg>
    ),
    adorno: '♡',
  },
];

export const Itinerary: React.FC<ItineraryProps> = ({  }) => {
  const doradoHex = '#d9a362';
  const azulMarino = '#0f2042';

  return (
    <section className="relative w-full max-w-lg mx-auto py-10 px-2 sm:px-4 overflow-hidden select-none">

      {/* ENCABEZADO DEL ITINERARIO */}
      <div className="text-center space-y-1 mb-8 pt-4">
        <h2 
          className="font-heading text-3xl sm:text-4xl tracking-[0.2em] uppercase font-light"
          style={{ color: azulMarino }}
        >
          ITINERARIO
        </h2>
        
        <p 
          className="font-heading text-[11px] sm:text-xs tracking-[0.3em] uppercase font-semibold pt-0.5"
          style={{ color: doradoHex }}
        >
          DE LA NOCHE
        </p>

        {/* Adorno Corazón Dorado Superior */}
        <div className="flex items-center justify-center gap-2 pt-1.5">
          <span className="h-[1px] w-10" style={{ backgroundColor: doradoHex }} />
          <span className="text-xs" style={{ color: doradoHex }}>♡</span>
          <span className="h-[1px] w-10" style={{ backgroundColor: doradoHex }} />
        </div>
      </div>

      {/* CONTENEDOR DE LA LÍNEA DE TIEMPO */}
      <div className="relative pl-1 sm:pl-2 pr-1 space-y-4">
        
        {/* LÍNEA VERTICAL CON BOLITAS DORADAS */}
        <div 
          className="absolute left-[54px] sm:left-[64px] top-4 bottom-8 w-[2px] -z-0"
          style={{ backgroundColor: doradoHex }}
        />

        {itinerarioEventos.map((item, index) => (
          <div key={index} className="relative flex items-center gap-2 sm:gap-3 z-10 group">
            
            {/* 1. COLUMNA DE HORA */}
            <div className="w-[42px] sm:w-[50px] text-right shrink-0">
              <span className="block font-heading text-base sm:text-lg font-bold leading-none" style={{ color: azulMarino }}>
                {item.hora}
              </span>
              <span className="block font-heading text-[9px] sm:text-[10px] tracking-widest uppercase font-semibold mt-0.5" style={{ color: azulMarino }}>
                {item.periodo}
              </span>
            </div>

            {/* 2. NODOS EN LA LÍNEA VERTICAL */}
            <div className="relative flex items-center justify-center shrink-0">
              <span 
                className="w-2.5 h-2.5 rounded-full border-2 bg-white shadow-sm transition-transform duration-300 group-hover:scale-125"
                style={{ borderColor: doradoHex, backgroundColor: doradoHex }}
              />
            </div>

            {/* 3. ÍCONO EN CÍRCULO AZUL MARINO */}
            <div 
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center shrink-0 border-2 shadow-sm transition-transform duration-300 group-hover:scale-105"
              style={{ backgroundColor: azulMarino, borderColor: doradoHex }}
            >
              {item.icono}
            </div>

            {/* 4. TARJETA AMPLIA CON BORDES REDONDEADOS (rounded-2xl) */}
            <div 
              className="relative flex-1 bg-white/75 backdrop-blur-sm border rounded-2xl py-2.5 px-3.5 shadow-sm transition-all duration-300 hover:bg-white/90 pr-7"
              style={{ borderColor: `${doradoHex}66` }}
            >
              <h3 className="font-heading text-xs sm:text-sm font-bold tracking-wider uppercase leading-tight" style={{ color: azulMarino }}>
                {item.titulo}
              </h3>
              
              <p className="font-heading text-[11px] sm:text-xs text-slate-700 whitespace-pre-line leading-snug pt-0.5">
                {item.descripcion}
              </p>

              {/* Detalle decorativo fijo arriba a la derecha */}
              <span className="absolute top-2.5 right-3 text-xs opacity-75 pointer-events-none" style={{ color: doradoHex }}>
                {item.adorno}
              </span>
            </div>

          </div>
        ))}

      </div>

    </section>
  );
};