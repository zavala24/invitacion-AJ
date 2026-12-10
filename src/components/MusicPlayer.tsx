import { forwardRef } from 'react';

interface MusicPlayerProps {
  isPlaying: boolean;
  onToggle: () => void;
  tituloCancion?: string;
  fuenteElegante?: string;
  audioSrc?: string;
}

const DobleCorcheaIcono = ({ color }: { color: string }) => (
  <svg
    viewBox="0 0 24 24"
    className="w-7 h-7"
    fill={color}
    aria-hidden="true"
  >
    <path d="M9 4v10.55A3.5 3.5 0 1 0 11 18V8l8-2v6.55A3.5 3.5 0 1 0 21 16V3L9 5.5V4z" />
  </svg>
);

export const MusicPlayer = forwardRef<HTMLAudioElement, MusicPlayerProps>(
  (
    {
      isPlaying,
      onToggle,
      tituloCancion = 'Dios bendiga nuestro amor',
      fuenteElegante = '"Cormorant Garamond", "Playfair Display", Georgia, serif',
      audioSrc = '/musica.mp3',
    },
    ref
  ) => {
    const doradoHex = '#b59867';
    const cremaHex = '#f6f3ea';

    return (
      <>
        <style>
          {`
            @keyframes eqBar1 {
              0%, 100% { height: 5px; }
              50% { height: 16px; }
            }
            @keyframes eqBar2 {
              0%, 100% { height: 16px; }
              50% { height: 7px; }
            }
            @keyframes eqBar3 {
              0%, 100% { height: 9px; }
              50% { height: 18px; }
            }
            .animate-eq-1 { animation: eqBar1 0.8s ease-in-out infinite; }
            .animate-eq-2 { animation: eqBar2 0.7s ease-in-out infinite; }
            .animate-eq-3 { animation: eqBar3 0.9s ease-in-out infinite; }
          `}
        </style>

        <audio ref={ref} src={audioSrc} loop />

        <div
          className="fixed bottom-6 right-6 z-50 flex flex-col items-center gap-1 max-w-[145px] select-none"
          style={{ fontFamily: fuenteElegante }}
        >
          <button
            type="button"
            onClick={onToggle}
            aria-label={isPlaying ? 'Pausar música' : 'Reproducir música'}
            className="relative flex items-center justify-center w-16 h-16 rounded-full border shadow-lg transition-transform duration-200 hover:scale-105 active:scale-95 cursor-pointer"
            style={{
              backgroundColor: cremaHex,
              borderColor: `${doradoHex}88`,
            }}
          >
            {isPlaying ? (
              <div className="flex items-end justify-center gap-[3.5px] h-5 w-7">
                <span
                  className="w-[3.5px] rounded-full animate-eq-1"
                  style={{ backgroundColor: doradoHex }}
                />
                <span
                  className="w-[3.5px] rounded-full animate-eq-2"
                  style={{ backgroundColor: doradoHex }}
                />
                <span
                  className="w-[3.5px] rounded-full animate-eq-3"
                  style={{ backgroundColor: doradoHex }}
                />
              </div>
            ) : (
              <DobleCorcheaIcono color={doradoHex} />
            )}
          </button>

          <span className="text-sm font-normal tracking-wide px-2.5 py-0.5 rounded-full bg-[#f6f3ea]/95 text-[#3b3732] shadow-2xs">
            {isPlaying ? 'Pausa' : 'Música'}
          </span>

          {tituloCancion && (
            <span
              className="text-[11px] italic text-center leading-tight px-2 py-0.5 rounded-lg bg-[#f6f3ea]/90 text-[#3b3732]/90 line-clamp-2 shadow-2xs"
              title={tituloCancion}
            >
              {tituloCancion}
            </span>
          )}
        </div>
      </>
    );
  }
);

MusicPlayer.displayName = 'MusicPlayer';