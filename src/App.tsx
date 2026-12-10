import { useEffect, useRef, useState } from 'react';
import clienteMock from './data/config';
import { useScrollBackground } from './hooks/useScrollBackground';
import { FloralDivider } from './components/FloralDivider';
import { CanvaHero } from './components/CanvaHero';
import { Countdown } from './components/Countdown';
import { DressCode } from './components/DressCode';
import { GiftRegistry } from './components/GiftRegistry';
import { MusicPlayer } from './components/MusicPlayer';
import { GallerySlider } from './components/GallerySlider';
import { SharePhotos } from './components/SharePhotos';
import { EnvelopeModal } from './components/EnvelopeModal';
import { AdminDashboard } from './components/AdminDashboard';
import { OrganizerFooter } from './components/OrganizerFooter';
import { DeveloperContact } from './components/DeveloperContact';
import { EventStack } from './components/EventStack';
import { RsvpSection } from './components/RsvpSection';

function App() {
  const config = clienteMock;
  const { tema } = config;
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const confirmacionRef = useRef<HTMLElement | null>(null);
  const [vista, setVista] = useState<'invitacion' | 'admin'>('invitacion');
  const [mostrarSobre, setMostrarSobre] = useState(false);
  const [pasoConfirmacion, setPasoConfirmacion] = useState(false);
  const mostrarFondoFijo = useScrollBackground(150);

  useEffect(() => {
    let rafId = 0;

    const actualizarEstado = () => {
      rafId = 0;
      const el = confirmacionRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const limite = window.innerHeight;

      setPasoConfirmacion((prev) => {
        if (!prev && rect.bottom <= limite + 60) return true;
        if (prev && rect.bottom > limite + 140) return false;
        return prev;
      });
    };

    const onScrollOrResize = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(actualizarEstado);
      }
    };

    actualizarEstado();
    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
    };
  }, [vista]);

  const handleOpenEnvelope = () => {
    if (audioRef.current) {
      audioRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch((err) => console.log(err));
    }
  };

  const handleToggleMusic = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch((err) => console.log(err));
    }
  };

  const fondoFijo = tema.fondoTemplateUrl || tema.fondoUrl;
  const visibleFondo = Boolean(fondoFijo && mostrarFondoFijo && !pasoConfirmacion);
  const fuenteElegante = `"${tema?.fuenteElegante || 'Cormorant Garamond'}", "Cormorant Garamond", "Playfair Display", Georgia, serif`;
  const tituloCancion = config.musica?.titulo || 'Dios bendiga nuestro amor';
  const audioSrc = config.musica?.url || '/musica.mp3';

  return (
    <>
      {vista === 'invitacion' && (
        <>
          {mostrarSobre && (
            <EnvelopeModal config={config} onOpen={handleOpenEnvelope} />
          )}
          <MusicPlayer
            ref={audioRef}
            isPlaying={isPlaying}
            onToggle={handleToggleMusic}
            tituloCancion={tituloCancion}
            fuenteElegante={fuenteElegante}
            audioSrc={audioSrc}
          />
        </>
      )}

      <main
        className="min-h-screen py-0 px-0 sm:py-6 sm:px-6 font-body transition-colors duration-300"
        style={
          {
            backgroundColor: tema.bg || '#f6f3ea',
            '--color-primary': tema.primary,
            '--color-primary-hover': tema.primaryHover,
            '--color-accent': tema.accent,
            '--color-text': tema.text,
          } as React.CSSProperties
        }
      >
        {vista === 'invitacion' ? (
          <>
            {fondoFijo && (
              <div
                aria-hidden="true"
                className={`fixed inset-y-0 left-1/2 -translate-x-1/2 w-full max-w-md pointer-events-none z-0 overflow-hidden transition-opacity duration-500 ease-out ${
                  visibleFondo ? 'opacity-100' : 'opacity-0'
                }`}
              >
                <img
                  src={fondoFijo}
                  alt=""
                  className="w-full h-full object-cover object-center"
                />
              </div>
            )}

            <div className="w-full max-w-md mx-auto rounded-none sm:rounded-3xl sm:shadow-xl overflow-x-clip border-0 sm:border sm:border-[#d9a362]/30 relative">
              <div className="relative z-10">
                <section id="inicio">
                  <CanvaHero config={config} />
                </section>

                <FloralDivider src={tema.divisorFloresUrl} />

                {config.modulos.cuentaRegresiva && (
                  <Countdown general={config.general} tema={config.tema} />
                )}

                <FloralDivider src={tema.divisorFloresUrl} />

                <EventStack
                  general={config.general}
                  ceremonia={config.ceremonia}
                  ceremoniaCivil={config.ceremoniaCivil}
                  recepcion={config.recepcion}
                  tema={config.tema}
                />

                <FloralDivider src={tema.divisorFloresUrl} />

                {config.modulos.galeria && (
                  <section id="galeria">
                    <GallerySlider
                      fotos={config.media.galeria}
                      subtitulo={config.general.frase}
                      tema={config.tema}
                    />
                  </section>
                )}

                <FloralDivider src={tema.divisorFloresUrl} />

                <section id="vestimenta" className="px-4 py-2">
                  <DressCode dressCode={config.dressCode} tema={config.tema} />
                </section>

                <FloralDivider src={tema.divisorFloresUrl} />

                {config.modulos.mesaRegalos && (
                  <section id="regalos" className="w-full">
                    <GiftRegistry regalos={config.regalos} tema={config.tema} />
                  </section>
                )}

                <FloralDivider src={tema.divisorFloresUrl} />

                {config.modulos.compartirFotos && (
                  <section id="compartir-fotos" className="w-full">
                    <SharePhotos
                      compartirFotos={config.compartirFotos}
                      tema={config.tema}
                    />
                  </section>
                )}

                <FloralDivider src={tema.divisorFloresUrl} />

                {config.modulos.rsvp && (
                  <section
                    id="confirmacion"
                    ref={confirmacionRef}
                    className="w-full"
                  >
                    <RsvpSection general={config.general} tema={config.tema} />
                  </section>
                )}
              </div>
            </div>

            <div
              className="relative z-10 w-full max-w-md mx-auto mt-6 py-6 px-4 rounded-none sm:rounded-2xl text-center space-y-2"
              style={{ backgroundColor: '#f6f3ea' }}
            >
              <OrganizerFooter
                config={config}
                vista={vista}
                setVista={setVista}
                tema={tema}
              />
              <DeveloperContact
                contacto={clienteMock.contactoDesarrollador}
                tema={clienteMock.tema}
              />
            </div>
          </>
        ) : (
          <div className="w-full max-w-5xl mx-auto bg-white rounded-3xl shadow-xl p-4 sm:p-8">
            <div className="flex justify-between items-center pb-4 border-b mb-6">
              <button
                onClick={() => setVista('invitacion')}
                className="text-xs sm:text-sm font-bold flex items-center gap-1.5 px-3 py-1.5 rounded-xl border bg-slate-50 hover:bg-slate-100 transition-all text-slate-700 cursor-pointer"
              >
                ← Volver a la Invitación
              </button>
            </div>
            <AdminDashboard
              tema={config.tema}
              passwordCorrecta={config.adminPassword}
              slug={config.slug}
            />
          </div>
        )}
      </main>
    </>
  );
}

export default App;