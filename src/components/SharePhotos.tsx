import React from 'react';
import type { InvitacionConfig } from '../types/invitacion';

interface SharePhotosProps {
  compartirFotos?: InvitacionConfig['compartirFotos'];
  tema: InvitacionConfig['tema'];
}

export const SharePhotos: React.FC<SharePhotosProps> = ({
  compartirFotos,
  tema,
}) => {
  const fuenteElegante = `"${tema?.fuenteElegante || 'Cormorant Garamond'}", "Cormorant Garamond", "Playfair Display", Georgia, serif`;
  const colorBoton = '#a69374';

  const urlDrive = compartirFotos?.driveUrl || 'https://drive.google.com';
  const qrApiUrl = `https://api.qrserver.com/v1/create-qr-code/?size=240x240&data=${encodeURIComponent(urlDrive)}&color=1e1e1e`;

  return (
    <section className="relative w-full min-h-[580px] flex items-center justify-center px-6 py-20 overflow-hidden select-none">
      <div className="relative z-10 w-full max-w-md mx-auto text-center flex flex-col items-center justify-center space-y-5">
        <h2
          className="text-[40px] sm:text-[46px] font-normal tracking-[0.01em] leading-[1.08] text-white"
          style={{
            fontFamily: fuenteElegante,
            textShadow: '0 2px 10px rgba(0, 0, 0, 0.45)',
          }}
        >
          <span className="block">Compartimos este día</span>
          <span className="block">junto a ti</span>
        </h2>

        <p
          className="text-lg sm:text-xl italic font-normal leading-snug text-white/95"
          style={{
            fontFamily: fuenteElegante,
            textShadow: '0 1px 8px rgba(0, 0, 0, 0.45)',
          }}
        >
          Comparte tus fotos y videos de este hermoso dia
        </p>

        <div className="p-2.5 bg-white shadow-lg">
          <img
            src={compartirFotos?.qrUrl || qrApiUrl}
            alt="Código QR para compartir fotos"
            className="w-40 h-40 sm:w-44 sm:h-44 object-contain"
          />
        </div>

        <p
          className="text-lg sm:text-xl italic font-normal leading-snug text-white/95"
          style={{
            fontFamily: fuenteElegante,
            textShadow: '0 1px 8px rgba(0, 0, 0, 0.45)',
          }}
        >
          Escanea el código QR y sube tus fotos
        </p>

        <div className="pt-1 w-full flex justify-center">
          <a
            href={urlDrive}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center w-full max-w-[235px] py-3 px-6 rounded-xl text-sm sm:text-base font-normal text-[#f7f4eb] shadow-md transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98]"
            style={{
              backgroundColor: colorBoton,
              fontFamily: fuenteElegante,
            }}
          >
            Subir fotos
          </a>
        </div>
      </div>
    </section>
  );
};