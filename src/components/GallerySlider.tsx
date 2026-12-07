import React, { useState } from 'react';
import type { InvitacionConfig } from '../types/invitacion';

interface GallerySliderProps {
  fotos?: string[];
  tema: InvitacionConfig['tema'];
}

export const GallerySlider: React.FC<GallerySliderProps> = ({ fotos, tema }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Imágenes de la sesión de fotos guardadas en /public/sesionFotos/
  // NOTA: Si tus imágenes son .jpg o .webp en lugar de .png, cambia la extensión aquí.
  const imagenes = (fotos && fotos.length > 0) ? fotos : [
    '/sesionFotos/XV-2.png',
    '/sesionFotos/XV-3.png',
    '/sesionFotos/XV-4.png',
    '/sesionFotos/XV-5.png',
  ];

  const doradoHex = '#d9a362';
  const azulMarino = tema.primary || '#31496a';

  const prevSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? imagenes.length - 1 : prevIndex - 1
    );
  };

  const nextSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === imagenes.length - 1 ? 0 : prevIndex + 1
    );
  };

  return (
<section className="relative w-full text-center pt-0 pb-10 px-4 my-2 overflow-hidden select-none">
      <div className="relative z-10 max-w-md mx-auto space-y-6">
        
        {/* ÍCONO EN CÍRCULO */}
        <div className="flex justify-center">
          <div 
            className="w-16 h-16 rounded-full flex items-center justify-center border-2 shadow-sm bg-white/80 backdrop-blur-sm transition-transform duration-300 hover:scale-105"
            style={{ borderColor: doradoHex, color: azulMarino }}
          >
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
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
            SESIÓN DE FOTOS
          </h2>
          <span className="h-[1px] w-10 sm:w-14" style={{ backgroundColor: `${doradoHex}88` }} />
        </div>

        {/* MARCO / CONTENEDOR DEL CARRUSEL PREMIUM */}
        <div 
          className="relative w-full aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl border-2 bg-slate-900/5 group"
          style={{ borderColor: `${doradoHex}66` }}
        >
          {/* IMAGEN ACTUAL CON TRANSICIÓN */}
          <img
            key={currentIndex}
            src={imagenes[currentIndex]}
            alt={`Sesión de fotos ${currentIndex + 1}`}
            className="w-full h-full object-cover transition-all duration-700 ease-in-out transform hover:scale-105"
          />

          {/* SOMBRA Y DEGRADADO ELEGANTE EN LOS BORDES */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-slate-950/20 pointer-events-none" />

          {/* FLECHA IZQUIERDA */}
          <button
            onClick={prevSlide}
            aria-label="Imagen anterior"
            className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/80 backdrop-blur-md flex items-center justify-center shadow-lg transition-all duration-300 hover:scale-110 hover:bg-white active:scale-95 border border-[#d9a362]/40"
            style={{ color: azulMarino }}
          >
            <svg className="w-5 h-5 stroke-current fill-none stroke-[2.5]" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
            </svg>
          </button>

          {/* FLECHA DERECHA */}
          <button
            onClick={nextSlide}
            aria-label="Siguiente imagen"
            className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/80 backdrop-blur-md flex items-center justify-center shadow-lg transition-all duration-300 hover:scale-110 hover:bg-white active:scale-95 border border-[#d9a362]/40"
            style={{ color: azulMarino }}
          >
            <svg className="w-5 h-5 stroke-current fill-none stroke-[2.5]" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
            </svg>
          </button>

          {/* INDICADORES (PUNTOS / DOTS) */}
          <div className="absolute bottom-4 left-0 right-0 flex items-center justify-center gap-2">
            {imagenes.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                aria-label={`Ir a la foto ${idx + 1}`}
                className={`transition-all duration-300 rounded-full ${
                  currentIndex === idx
                    ? 'w-7 h-2 bg-[#d9a362] shadow-md'
                    : 'w-2 h-2 bg-white/60 hover:bg-white'
                }`}
              />
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};