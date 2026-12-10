import { forwardRef } from 'react';

interface MusicPlayerProps {
  isPlaying: boolean;
  onToggle: () => void;
  fuenteElegante?: string;
  audioSrc?: string;
}

const DobleCorcheaIcono = ({ color }: { color: string }) => (
  <svg
    viewBox="0 0 24 24"
    className="w-6 h-6"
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
          `}
        </style>

        <audio ref={ref} src={audioSrc} loop />

        <div
          className="fixed bottom-5 right-5 z-50 flex flex-col items-center gap-1 select-none"
          style={{ fontFamily: fuenteElegante }}
        >
          <button
            type="button"
            onClick={onToggle}
            aria-label={isPlaying ? 'Pausar música' : 'Reproducir música'}
            className="relative flex items-center justify-center w-13 h-13 rounded-full border shadow-lg transition-transform duration-200 hover:scale-105 active:scale-95 cursor-pointer"
            style={{
              backgroundColor: cremaHex,
              borderColor: `${doradoHex}88`,
            }}
          >
            {isPlaying ? (
              <div className="flex items-end justify-center gap-[3px] h-4 w-6">
                <span
                  className="w-[3px] rounded-full animate-eq-1"
                  style={{ backgroundColor: doradoHex }}
                />
                <span
                  className="w-[3px] rounded-full animate-eq-2"
                  style={{ backgroundColor: doradoHex }}
                />
                <span
                  className="w-[3px] rounded-full animate-eq-3"
                  style={{ backgroundColor: doradoHex }}
                />
              </div>
            ) : (
              <DobleCorcheaIcono color={doradoHex} />
            )}
          </button>

          <span
            className="text-xs font-medium tracking-wide px-2 py-0.5 rounded-full bg-[#f6f3ea]/90 text-[#3b3732] shadow-2xs"
          >
            {isPlaying ? 'Pausa' : 'Música'}
          </span>
        </div>
      </>
    );
  }
);

MusicPlayer.displayName = 'MusicPlayer';