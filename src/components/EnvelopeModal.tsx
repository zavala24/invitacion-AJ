import React, { useState, useRef } from 'react';
import type { InvitacionConfig } from '../types/invitacion';

interface EnvelopeModalProps {
  config: InvitacionConfig;
  onOpen: () => void;
}

export const EnvelopeModal: React.FC<EnvelopeModalProps> = ({ onOpen }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isFading, setIsFading] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const handleOpenEnvelope = () => {
    if (!isPlaying) {
      setIsPlaying(true);
      onOpen();
      videoRef.current?.play();
    }
  };

  const handleCloseModal = () => {
    if (isFading) return;
    setIsFading(true);
    
    setTimeout(() => {
      setIsOpen(true);
    }, 500);
  };

  if (isOpen) return null;

  return (
    <div 
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/80 px-4 transition-opacity duration-500 ease-in-out ${
        isFading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Contenedor con ancho fijo */}
      <div className="relative max-w-sm sm:max-w-md w-full flex flex-col items-center">
        
        {/* El video no cambia de tamaño jamás */}
        <video
          ref={videoRef}
          src="/sobre-preview-video.mp4"
          poster="/sobre-preview.png"
          preload="auto"
          playsInline
          onEnded={handleCloseModal}
          onClick={isPlaying ? handleCloseModal : handleOpenEnvelope}
          className="w-full h-auto rounded-lg shadow-2xl cursor-pointer block"
        />

        {/* El texto está posicionado de forma absoluta para no empujar el video cuando desaparece */}
        <div 
          className={`absolute -bottom-10 left-0 right-0 text-center transition-opacity duration-300 pointer-events-none ${
            isPlaying ? 'opacity-0' : 'opacity-100'
          }`}
        >
          <p className="text-white font-serif text-base sm:text-lg tracking-wide animate-pulse">
            Toca el sobre para abrir
          </p>
        </div>

      </div>
    </div>
  );
};