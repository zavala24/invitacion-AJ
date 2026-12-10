import React, { useState, useRef } from 'react';
import type { InvitacionConfig } from '../types/invitacion';
import { FloralDivider } from './FloralDivider';

interface GallerySliderProps {
  fotos?: string[];
  subtitulo?: string;
  tema: InvitacionConfig['tema'];
}

export const GallerySlider: React.FC<GallerySliderProps> = ({
  fotos,
  subtitulo = 'La clave es disfrutar cada momento',
  tema,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [modalIndex, setModalIndex] = useState<number | null>(null);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const startXRef = useRef<number | null>(null);
  const movedDistanceRef = useRef(0);

  const defaultFotos = Array.from(
    { length: 16 },
    (_, i) => `/sesionFotos/foto-${i + 1}.jpeg`
  );

  // Si la prop `fotos` viene vacía o con rutas viejas (.jpg), usa las 16 fotos `.jpeg` en `/public/sesionFotos/`
  const tieneFotosValidas =
    Array.isArray(fotos) &&
    fotos.length > 0 &&
    fotos.some((ruta) => ruta.includes('/sesionFotos/foto-') && ruta.endsWith('.jpeg'));

  const imagenes = tieneFotosValidas ? fotos! : defaultFotos;

  const fuenteElegante = `"${tema.fuenteElegante}", "Cormorant Garamond", serif`;
  const fuenteCursiva = `"Alex Brush", "Great Vibes", cursive`;
  const colorDorado = tema.accent || '#c4a97d';
  const colorTexto = tema.text || '#3b3732';

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? imagenes.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === imagenes.length - 1 ? 0 : prev + 1));
  };

  const handleStart = (clientX: number) => {
    startXRef.current = clientX;
    movedDistanceRef.current = 0;
    setIsDragging(true);
  };

  const handleMove = (clientX: number) => {
    if (startXRef.current === null) return;
    const delta = clientX - startXRef.current;
    movedDistanceRef.current = Math.max(
      movedDistanceRef.current,
      Math.abs(delta)
    );
    setDragOffset(delta);
  };

  const handleEnd = () => {
    if (startXRef.current === null) return;
    const threshold = 45;

    if (dragOffset <= -threshold) {
      nextSlide();
    } else if (dragOffset >= threshold) {
      prevSlide();
    }

    startXRef.current = null;
    setDragOffset(0);
    setIsDragging(false);
  };

  const handleCenterPhotoClick = () => {
    if (movedDistanceRef.current < 8) {
      setModalIndex(currentIndex);
    }
  };

  const prevIdx = currentIndex === 0 ? imagenes.length - 1 : currentIndex - 1;
  const nextIdx = currentIndex === imagenes.length - 1 ? 0 : currentIndex + 1;

  return (
    <section className="relative w-full bg-[#f7f4eb] pb-12 overflow-hidden select-none text-center">
      {/* FLORES SUPERIORES */}
      <div className="relative z-10 w-full">
        <FloralDivider />
      </div>

      {/* TÍTULO Y SUBTÍTULO */}
      <div className="relative z-10 max-w-md mx-auto pt-14 sm:pt-16 px-6 space-y-2">
        <h2
          className="text-3xl sm:text-4xl font-normal leading-tight"
          style={{
            color: colorTexto,
            fontFamily: fuenteElegante,
          }}
        >
          Retratos de nuestro
          <span className="block">amor</span>
        </h2>

        <p
          className="text-lg sm:text-xl leading-snug pt-0.5"
          style={{
            color: colorDorado,
            fontFamily: fuenteCursiva,
          }}
        >
          {subtitulo}
        </p>
      </div>

      {/* ÍCONO DE CÁMARA CON FLASH */}
      <div className="relative z-10 mt-5 mb-6 flex justify-center">
        <svg
          viewBox="0 0 64 56"
          className="w-12 h-11"
          fill="none"
          aria-hidden="true"
        >
          <rect
            x="36"
            y="4"
            width="12"
            height="10"
            rx="2"
            stroke={colorDorado}
            strokeWidth="1.8"
          />
          <line
            x1="42"
            y1="14"
            x2="42"
            y2="18"
            stroke={colorDorado}
            strokeWidth="1.8"
          />
          <rect
            x="14"
            y="18"
            width="36"
            height="28"
            rx="5"
            fill="#f7f4eb"
            stroke={colorDorado}
            strokeWidth="1.8"
          />
          <circle
            cx="32"
            cy="32"
            r="8.5"
            stroke={colorDorado}
            strokeWidth="1.8"
          />
          <circle
            cx="32"
            cy="32"
            r="3.2"
            stroke={colorDorado}
            strokeWidth="1.6"
          />
        </svg>
      </div>

      {/* CARRUSEL DESLIZABLE TIPO MARCO BLANCO */}
      <div
        onTouchStart={(e) => handleStart(e.touches[0].clientX)}
        onTouchMove={(e) => handleMove(e.touches[0].clientX)}
        onTouchEnd={handleEnd}
        onMouseDown={(e) => handleStart(e.clientX)}
        onMouseMove={(e) => isDragging && handleMove(e.clientX)}
        onMouseUp={handleEnd}
        onMouseLeave={() => isDragging && handleEnd()}
        style={{
          transform: `translateX(${dragOffset * 0.35}px)`,
          transition: isDragging ? 'none' : 'transform 260ms ease-out',
        }}
        className="relative z-10 flex items-stretch justify-center gap-3 w-full touch-pan-y cursor-grab active:cursor-grabbing"
      >
        {/* Foto anterior asomando a la izquierda */}
        <button
          type="button"
          onClick={prevSlide}
          aria-label="Foto anterior"
          className="w-[62%] sm:w-[250px] shrink-0 -ml-[52%] sm:-ml-[195px] bg-white p-2.5 sm:p-3 shadow-lg border border-[#e6dec8] opacity-95 hover:opacity-100 transition-opacity flex flex-col"
        >
          <div className="w-full aspect-[4/5] overflow-hidden bg-[#efeae0]">
            <img
              src={imagenes[prevIdx]}
              alt=""
              draggable={false}
              className="w-full h-full object-cover pointer-events-none"
            />
          </div>
        </button>

        {/* Tarjeta principal con marco blanco (clic para ampliar) */}
        <button
          type="button"
          onClick={handleCenterPhotoClick}
          aria-label={`Ampliar retrato ${currentIndex + 1}`}
          className="w-[76%] max-w-[285px] shrink-0 bg-white p-2.5 sm:p-3 shadow-xl border border-[#e6dec8] transition-all duration-300 text-left cursor-zoom-in"
        >
          <div className="relative w-full aspect-[4/5] overflow-hidden bg-[#efeae0]">
            <img
              key={imagenes[currentIndex]}
              src={imagenes[currentIndex]}
              alt={`Retrato ${currentIndex + 1}`}
              draggable={false}
              className="w-full h-full object-cover transition-all duration-500 pointer-events-none"
            />
          </div>
        </button>

        {/* Foto siguiente asomando a la derecha */}
        <button
          type="button"
          onClick={nextSlide}
          aria-label="Siguiente foto"
          className="w-[62%] sm:w-[250px] shrink-0 -mr-[52%] sm:-mr-[195px] bg-white p-2.5 sm:p-3 shadow-lg border border-[#e6dec8] opacity-95 hover:opacity-100 transition-opacity flex flex-col"
        >
          <div className="w-full aspect-[4/5] overflow-hidden bg-[#efeae0]">
            <img
              src={imagenes[nextIdx]}
              alt=""
              draggable={false}
              className="w-full h-full object-cover pointer-events-none"
            />
          </div>
        </button>
      </div>

      {/* INDICADORES (DOTS) */}
      <div className="relative z-10 mt-5 flex items-center justify-center gap-2 flex-wrap px-6">
        {imagenes.map((_, idx) => {
          const activo = currentIndex === idx;
          return (
            <button
              key={idx}
              type="button"
              onClick={() => setCurrentIndex(idx)}
              aria-label={`Ir a la foto ${idx + 1}`}
              className="w-2.5 h-2.5 rounded-full transition-all duration-200"
              style={{
                backgroundColor: activo ? '#b89456' : '#d6cbb8',
                transform: activo ? 'scale(1.15)' : 'scale(1)',
              }}
            />
          );
        })}
      </div>

      {/* VISOR MODAL (LIGHTBOX) AL DAR CLIC EN LA FOTO */}
      {modalIndex !== null && (
        <div
          onClick={() => setModalIndex(null)}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-lg w-full flex flex-col items-center gap-3"
          >
            <button
              type="button"
              onClick={() => setModalIndex(null)}
              aria-label="Cerrar imagen ampliada"
              className="self-end px-3 py-1 rounded-full bg-white/15 hover:bg-white/25 text-[#f7f4eb] text-sm tracking-wide transition-colors"
            >
              Cerrar ✕
            </button>

            <div className="w-full bg-white p-2.5 sm:p-3 shadow-2xl border border-[#e6dec8]">
              <div className="w-full max-h-[75vh] overflow-hidden bg-[#efeae0] flex items-center justify-center">
                <img
                  src={imagenes[modalIndex]}
                  alt={`Retrato ampliado ${modalIndex + 1}`}
                  className="max-h-[75vh] w-auto max-w-full object-contain"
                />
              </div>
            </div>

            <div className="flex items-center justify-between w-full px-2 text-[#f7f4eb] text-sm">
              <button
                type="button"
                onClick={() =>
                  setModalIndex((prev) =>
                    prev === null
                      ? 0
                      : prev === 0
                        ? imagenes.length - 1
                        : prev - 1
                  )
                }
                className="px-4 py-1.5 rounded-full bg-white/15 hover:bg-white/25 transition-colors"
              >
                ← Anterior
              </button>

              <span>
                {modalIndex + 1} / {imagenes.length}
              </span>

              <button
                type="button"
                onClick={() =>
                  setModalIndex((prev) =>
                    prev === null
                      ? 0
                      : prev === imagenes.length - 1
                        ? 0
                        : prev + 1
                  )
                }
                className="px-4 py-1.5 rounded-full bg-white/15 hover:bg-white/25 transition-colors"
              >
                Siguiente →
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};