import { forwardRef } from 'react';

interface MusicPlayerProps {
  isPlaying: boolean;
  onToggle: () => void;
}

export const MusicPlayer = forwardRef<HTMLAudioElement, MusicPlayerProps>(
  ({ isPlaying, onToggle }, ref) => {
    const doradoHex = '#d9a362';

    return (
      <>
        {/* Estilos inyectados para las animaciones personalizadas del ecualizador */}
        <style>
          {`
            @keyframes eqBar1 {
              0%, 100% { height: 4px; }
              50% { height: 14px; }
            }
            @keyframes eqBar2 {
              0%, 100% { height: 14px; }
              50% { height: 6px; }
            }
            @keyframes eqBar3 {
              0%, 100% { height: 8px; }
              50% { height: 16px; }
            }
            .animate-eq-1 { animation: eqBar1 0.8s ease-in-out infinite; }
            .animate-eq-2 { animation: eqBar2 0.7s ease-in-out infinite; }
            .animate-eq-3 { animation: eqBar3 0.9s ease-in-out infinite; }
            .animate-spin-slow { animation: spin 8s linear infinite; }
          `}
        </style>

        {/* Archivo de audio */}
        <audio ref={ref} src="/musica.mp3" loop />

        {/* Botón Flotante Premium en la esquina inferior derecha */}
        <button
          onClick={onToggle}
          aria-label={isPlaying ? 'Pausar música' : 'Reproducir música'}
          className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-[#31496a]/90 hover:bg-[#1e304b] text-[#d9a362] border border-[#d9a362]/60 backdrop-blur-md px-4 py-2.5 rounded-full shadow-2xl transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer group select-none"
          style={{
            boxShadow: isPlaying 
              ? `0 0 20px -3px ${doradoHex}66, 0 10px 25px -5px rgba(0,0,0,0.5)`
              : '0 10px 25px -5px rgba(0,0,0,0.4)'
          }}
        >
          {/* ONDA AMBIENTAL CUANDO ESTÁ REPRODUCIENDO */}
          {isPlaying && (
            <span className="absolute -inset-0.5 rounded-full bg-[#d9a362]/20 animate-ping pointer-events-none" />
          )}

          {/* DISCO / ÍCONO CON ROTACIÓN */}
          <div className="relative flex items-center justify-center w-6 h-6 rounded-full bg-[#d9a362]/10 border border-[#d9a362]/40">
            {isPlaying ? (
              /* Ecualizador animado de 3 barras */
              <div className="flex items-end justify-center gap-[2px] h-4 w-4">
                <span className="w-[2.5px] bg-[#d9a362] rounded-full animate-eq-1" />
                <span className="w-[2.5px] bg-[#d9a362] rounded-full animate-eq-2" />
                <span className="w-[2.5px] bg-[#d9a362] rounded-full animate-eq-3" />
              </div>
            ) : (
              /* Ícono de Nota Musical / Play */
              <svg className="w-3.5 h-3.5 fill-current ml-0.5 text-[#d9a362] transition-transform group-hover:scale-110" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
            )}
          </div>

          {/* TEXTO CON FUENTE ELEGANTE */}
          <span className="text-xs font-heading font-bold uppercase tracking-widest text-white/95">
            {isPlaying ? 'Pausar' : 'Música'}
          </span>

          {/* INDICADOR DE ESTADO EN PUNTO GLOW */}
          <span 
            className="w-1.5 h-1.5 rounded-full transition-colors duration-300"
            style={{ backgroundColor: isPlaying ? '#34d399' : doradoHex }}
          />
        </button>
      </>
    );
  }
);

MusicPlayer.displayName = 'MusicPlayer';