import React from 'react';
import type { InvitacionConfig } from '../types/invitacion';

interface EventDetailsProps {
  ceremonia?: InvitacionConfig['ceremonia'];
  recepcion: InvitacionConfig['recepcion'];
  tema: InvitacionConfig['tema'];
}

export const EventDetails: React.FC<EventDetailsProps> = ({ ceremonia, recepcion, tema }) => {
  const tieneCeremonia = Boolean(ceremonia && ceremonia.lugar);
  const doradoHex = '#d9a362';

  // Enlaces a Google Maps
  const recepcionMapsUrl = 
    recepcion?.googleMapsUrl || 
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${recepcion.lugar}${recepcion.direccion}`)}`;

  const ceremoniaMapsUrl = 
    ceremonia?.googleMapsUrl || 
    (ceremonia ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${ceremonia.lugar}${ceremonia.direccion}`)}` : '');

  // Generador de enlace para Google Calendar
  const generarGoogleCalendarUrl = () => {
    // Evento: 27 de Noviembre de 2026 a las 21:00 HRS hasta el 28 de Noviembre a las 02:00 HRS
    const startIso = '20261127T210000';
    const endIso = '20261128T020000';

    const params = new URLSearchParams({
      action: 'TEMPLATE',
      text: 'Mis XV - Lía',
      dates: `${startIso}/${endIso}`,
      location: `${recepcion.lugar || 'Salón de Eventos'}, ${recepcion.direccion || ''}`,
      details: '¡Acompáñanos a celebrar los XV Años de Lía!',
    });

    return `https://calendar.google.com/calendar/render?${params.toString()}`;
  };

  const calendarUrl = generarGoogleCalendarUrl();

  // Manejador del toque/clic para compatibilidad con iOS (Apple Calendar nativo) y Android
  const handleCalendarClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent);

    if (isIOS) {
      e.preventDefault();

      const startIso = '20261127T210000Z';
      const endIso = '20261128T020000Z';
      const lugar = `${recepcion.lugar || 'Salón de Eventos'}, ${recepcion.direccion || ''}`;

      const icsContent = [
        'BEGIN:VCALENDAR',
        'VERSION:2.0',
        'PRODID:-//XV Lia//ES',
        'CALSCALE:GREGORIAN',
        'METHOD:PUBLISH',
        'BEGIN:VEVENT',
        'SUMMARY:Mis XV - Lía',
        'DESCRIPTION:¡Acompáñanos a celebrar los XV Años de Lía!',
        `LOCATION:${lugar}`,
        `DTSTART:${startIso}`,
        `DTEND:${endIso}`,
        'STATUS:CONFIRMED',
        'END:VEVENT',
        'END:VCALENDAR',
      ].join('\r\n');

      // Generar Data URI en Base64 para iOS
      const base64Content = btoa(unescape(encodeURIComponent(icsContent)));
      window.location.href = `data:text/calendar;charset=utf8;base64,${base64Content}`;
    }
  };

  // QR con alta legibilidad
  const qrCodeImageUrl = `https://quickchart.io/qr?text=${encodeURIComponent(calendarUrl)}&size=200&dark=111827&ecLevel=L&margin=1`;

  return (
    <section className="relative w-full max-w-md mx-auto text-center py-10 px-6 overflow-hidden select-none">
      <style>
        {`@import url('https://fonts.googleapis.com/css2?family=Alex+Brush&display=swap');`}
      </style>

      {/* Fondo dinámico */}
      {tema.fondoUrl && (
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-95 pointer-events-none -z-10"
          style={{ backgroundImage: `url("${tema.fondoUrl}")` }}
        />
      )}

      {/* ENCABEZADO */}
      <div className="flex items-center justify-center gap-2.5 mb-8">
        <span className="h-[1px] w-8 sm:w-12 bg-[#d9a362]/60"></span>
        <h2 
          className="text-xs font-bold tracking-[0.25em] uppercase"
          style={{ color: doradoHex }}
        >
          DETALLES DEL EVENTO
        </h2>
        <span className="h-[1px] w-8 sm:w-12 bg-[#d9a362]/60"></span>
      </div>

      {/* CONTENEDOR FLEXIBLE */}
      <div className={`flex flex-col ${tieneCeremonia ? 'sm:grid sm:grid-cols-2' : 'items-center'} gap-8 justify-center max-w-sm mx-auto`}>
        
        {/* CEREMONIA */}
        {tieneCeremonia && ceremonia && (
          <div className="flex flex-col items-center space-y-3">
            <div 
              className="w-16 h-16 rounded-full flex items-center justify-center border shadow-sm bg-white/80 backdrop-blur-sm"
              style={{ borderColor: `${doradoHex}60`, color: tema.primary }}
            >
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 21v-8m0 0l-3 3m3-3l3 3M12 3l8 6v12H4V9l8-6z" />
              </svg>
            </div>

            <h3 
              className="text-3xl sm:text-4xl"
              style={{ fontFamily: tema.fuenteElegante, color: doradoHex }}
            >
              Ceremonia
            </h3>

            <div className="space-y-1 text-center">
              <p className="font-bold text-sm" style={{ color: doradoHex }}>
                {ceremonia.lugar}
              </p>
              <p className="text-xs font-bold tracking-widest uppercase" style={{ color: tema.primary }}>
                {ceremonia.hora}
              </p>
              <p className="text-xs opacity-80 max-w-[200px] mx-auto leading-tight" style={{ color: tema.text }}>
                {ceremonia.direccion}
              </p>
            </div>

            <a
              href={ceremoniaMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-block px-6 py-2.5 rounded-full text-xs font-semibold tracking-wider text-white shadow-md transition-all duration-300 hover:scale-105 active:scale-95"
              style={{ backgroundColor: tema.primary }}
            >
              VER UBICACIÓN
            </a>
          </div>
        )}

        {/* RECEPCIÓN */}
        {recepcion && (
          <div className={`flex flex-col items-center space-y-3 ${!tieneCeremonia ? 'w-full max-w-xs' : ''}`}>
            
            <div 
              className={`${!tieneCeremonia ? 'w-20 h-20' : 'w-16 h-16'} rounded-full flex items-center justify-center border shadow-md bg-white/85 backdrop-blur-sm transition-all`}
              style={{ borderColor: `${doradoHex}60`, color: tema.primary }}
            >
              <svg className={`${!tieneCeremonia ? 'w-10 h-10' : 'w-8 h-8'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5m0 0v-5a2 2 0 012-2h2a2 2 0 012 2v5" />
              </svg>
            </div>

            <h3 
              className={`${!tieneCeremonia ? 'text-4xl sm:text-5xl' : 'text-3xl'}`}
              style={{ fontFamily: tema.fuenteElegante, color: tema.primary }}
            >
              Recepción
            </h3>

            <div className="space-y-1 text-center">
              <p 
                className={`${!tieneCeremonia ? 'text-base font-extrabold' : 'text-sm font-bold'}`} 
                style={{ color: doradoHex }}
              >
                {recepcion.lugar}
              </p>
              <p 
                className="text-xs font-bold tracking-widest uppercase py-0.5" 
                style={{ color: tema.primary }}
              >
                {recepcion.hora}
              </p>
              <p className="text-xs opacity-80 max-w-[220px] mx-auto leading-relaxed" style={{ color: tema.text }}>
                {recepcion.direccion}
              </p>
            </div>

            <a
              href={recepcionMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-block px-8 py-3 rounded-full text-xs font-semibold tracking-wider text-white shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
              style={{ backgroundColor: tema.primary }}
            >
              VER UBICACIÓN
            </a>

          </div>
        )}

      </div>

      {/* CÓDIGO QR */}
      <div className="mt-8 flex flex-col items-center space-y-2">
        <div className="p-2.5 bg-white rounded-xl shadow-md border-2 border-[#d9a362]/50">
          <a href={calendarUrl} onClick={handleCalendarClick} target="_blank" rel="noopener noreferrer">
            <img 
              src={qrCodeImageUrl} 
              alt="Escanea para agendar en tu calendario" 
              className="w-28 h-28 object-contain cursor-pointer hover:scale-105 transition-transform"
            />
          </a>
        </div>
        <p className="text-[11px] font-semibold tracking-wider text-[#d9a362] uppercase pt-1">
          Escanea o toca para agendar en tu calendario
        </p>
      </div>

    </section>
  );
};