import React from 'react';
import type { InvitacionConfig } from '../types/invitacion';

interface SharePhotosProps {
  compartirFotos?: InvitacionConfig['compartirFotos'];
  tema: InvitacionConfig['tema'];
}

export const SharePhotos: React.FC<SharePhotosProps> = ({ compartirFotos, tema }) => {
  const doradoHex = '#d9a362';
  const azulMarino = tema.primary || '#31496a';

  // Enlace a la carpeta de Google Drive configurada
  const urlDrive = compartirFotos?.driveUrl || 'https://drive.google.com';
  
  // Generación dinámica del código QR
  const qrApiUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(urlDrive)}&color=31496a`;

  return (
    <section className="relative w-full text-center pt-2 pb-10 px-4 my-2 overflow-hidden select-none">
      <div className="relative z-10 max-w-md mx-auto space-y-6">
        
        {/* ÍCONO EN CÍRCULO CON BORDE DORADO */}
        <div className="flex justify-center">
          <div 
            className="w-16 h-16 rounded-full flex items-center justify-center border-2 shadow-sm bg-white/80 backdrop-blur-sm transition-transform duration-300 hover:scale-105"
            style={{ borderColor: doradoHex, color: azulMarino }}
          >
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6.827 6.175A2.31 2.31 0 015.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 00-1.134-.175 2.31 2.31 0 01-1.64-1.055l-.822-1.316a2.192 2.192 0 00-1.736-1.039 48.774 48.774 0 00-5.232 0 2.192 2.192 0 00-1.736 1.039l-.821 1.316z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 12.75a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0zM18.75 10.5h.008v.008h-.008V10.5z" />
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
            {compartirFotos?.titulo || 'COMPARTE TUS FOTOS'}
          </h2>
          <span className="h-[1px] w-10 sm:w-14" style={{ backgroundColor: `${doradoHex}88` }} />
        </div>

        {/* TARJETA GLASSMORPHISM CON CÓDIGO QR Y BOTÓN */}
        <div 
          className="p-6 rounded-2xl bg-white/85 backdrop-blur-md border shadow-lg shadow-[#31496a]/5 space-y-5 text-center flex flex-col items-center"
          style={{ borderColor: `${doradoHex}55` }}
        >
          <p className="text-xs sm:text-sm text-slate-700 font-light leading-relaxed">
            {compartirFotos?.descripcion || '¡Queremos guardar todos los recuerdos especiales! Escanea el código QR o toca el botón para subir las fotos y videos que tomes durante la fiesta.'}
          </p>

          {/* MARCO DEL CÓDIGO QR */}
          <div 
            className="p-3 bg-white rounded-xl border-2 shadow-md transition-transform duration-300 hover:scale-105"
            style={{ borderColor: doradoHex }}
          >
            <img 
              src={compartirFotos?.qrUrl || qrApiUrl} 
              alt="Código QR Google Drive" 
              className="w-40 h-40 object-contain rounded-lg"
            />
          </div>

          {/* BOTÓN DIRECTO PARA DISPOSITIVOS MÓVILES */}
          <a
            href={urlDrive}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-xs font-bold tracking-widest uppercase text-white shadow-md transition-all duration-200 active:scale-95"
            style={{ backgroundColor: azulMarino }}
          >
            <svg className="w-4 h-4 fill-current text-[#d9a362]" viewBox="0 0 24 24">
              <path d="M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96zM14 13v4h-4v-4H7l5-5 5 5h-3z"/>
            </svg>
            Subir fotos al Drive
          </a>
        </div>

      </div>
    </section>
  );
};