import React from 'react';

export const Navbar: React.FC = () => {
  return (
    <nav className="sticky top-3 z-40 w-full max-w-md mx-auto bg-white/80 backdrop-blur-md rounded-full py-2 px-3 shadow-lg shadow-[#31496a]/5 mb-5 border border-[#d9a362]/40 transition-all select-none">
      <div className="flex items-center justify-between overflow-x-auto no-scrollbar gap-1 text-[10px] sm:text-[11px] font-medium tracking-widest uppercase text-[#31496a] px-1 whitespace-nowrap">
        
        <a 
          href="#inicio" 
          className="py-1 px-2 rounded-full hover:text-[#d9a362] hover:bg-[#31496a]/5 transition-all duration-200 active:scale-95"
        >
          Inicio
        </a>

        <span className="text-[#d9a362]/50 text-[8px]">•</span>

        <a 
          href="#detalles" 
          className="py-1 px-2 rounded-full hover:text-[#d9a362] hover:bg-[#31496a]/5 transition-all duration-200 active:scale-95"
        >
          Ubicación
        </a>

        <span className="text-[#d9a362]/50 text-[8px]">•</span>

        <a 
          href="#itinerario" 
          className="py-1 px-2 rounded-full hover:text-[#d9a362] hover:bg-[#31496a]/5 transition-all duration-200 active:scale-95"
        >
          Itinerario
        </a>

        <span className="text-[#d9a362]/50 text-[8px]">•</span>

        <a 
          href="#vestimenta" 
          className="py-1 px-2 rounded-full hover:text-[#d9a362] hover:bg-[#31496a]/5 transition-all duration-200 active:scale-95"
        >
          Código
        </a>

        <span className="text-[#d9a362]/50 text-[8px]">•</span>

        <a 
          href="#regalos" 
          className="py-1 px-2 rounded-full hover:text-[#d9a362] hover:bg-[#31496a]/5 transition-all duration-200 active:scale-95"
        >
          Regalos
        </a>

        <span className="text-[#d9a362]/50 text-[8px]">•</span>

        <a 
          href="#rsvp" 
          className="py-1 px-2 rounded-full font-bold text-[#d9a362] bg-[#31496a] hover:bg-[#1e304b] text-white transition-all duration-200 active:scale-95 shadow-sm"
        >
          RSVP
        </a>

      </div>
    </nav>
  );
};