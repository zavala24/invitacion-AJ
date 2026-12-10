import { useRef, useState } from 'react';
import clienteMock from './data/config';
import { useScrollBackground } from './hooks/useScrollBackground';
import { FloralDivider } from './components/FloralDivider';
import { CanvaHero } from './components/CanvaHero';
import { Countdown } from './components/Countdown';
import { CeremonySection } from './components/CeremonySection';
import { CivilCeremony } from './components/CivilCeremony';
import { CelebrationSection } from './components/CelebrationSection';
import { EventDetails } from './components/EventDetails';
import { DressCode } from './components/DressCode';
import { GiftRegistry } from './components/GiftRegistry';
import { RSVPForm } from './components/RSVPForm';
import { MusicPlayer } from './components/MusicPlayer';
import { Itinerary } from './components/Itinerary';
import { GallerySlider } from './components/GallerySlider';
import { SharePhotos } from './components/SharePhotos';
import { EnvelopeModal } from './components/EnvelopeModal';
import { AdminDashboard } from './components/AdminDashboard';
import { OrganizerFooter } from './components/OrganizerFooter';
import { DeveloperContact } from './components/DeveloperContact';
import { EventStack } from './components/EventStack';

const PaperDivider = () => (
  <div className="flex items-center justify-center gap-3 w-2/3 mx-auto">
    <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-[var(--color-primary)]/30 to-[var(--color-primary)]/50"></span>
    <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent via-[var(--color-primary)]/30 to-[var(--color-primary)]/50"></span>
  </div>
);

function App() {
  const config = clienteMock;
  const { tema } = config;
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [vista, setVista] = useState<'invitacion' | 'admin'>('invitacion');
  const [mostrarSobre, setMostrarSobre] = useState(false);
  const mostrarFondoFijo = useScrollBackground(150);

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
          />
        </>
      )}

      <main
        className="min-h-screen py-6 px-3 sm:px-6 font-body transition-colors duration-300"
        style={
          {
            backgroundColor: tema.bg,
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
                className={`fixed inset-y-0 left-1/2 -translate-x-1/2 w-full max-w-md pointer-events-none z-0 overflow-hidden transition-opacity duration-300 ${
                  mostrarFondoFijo ? 'opacity-100' : 'opacity-0'
                }`}
              >
                <img
                  src={fondoFijo}
                  alt=""
                  className="w-full h-full object-cover object-center"
                />
              </div>
            )}

            <div className="w-full max-w-md mx-auto sm:rounded-3xl shadow-2xl overflow-hidden border border-blue-100 relative">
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
                {config.modulos.itinerario && (
                  <section id="itinerario">
                    <Itinerary tema={config.tema} />
                  </section>
                )}

                <section id="detalles" className="px-0 py-2">
                  <EventDetails
                    ceremonia={config.ceremonia}
                    recepcion={config.recepcion}
                    tema={config.tema}
                  />
                </section>

                <PaperDivider />

                {config.modulos.mesaRegalos && (
                  <section id="regalos" className="px-4 py-2">
                    <GiftRegistry regalos={config.regalos} tema={config.tema} />
                  </section>
                )}

                <PaperDivider />

                {config.modulos.compartirFotos && (
                  <section id="compartir-fotos">
                    <SharePhotos
                      compartirFotos={config.compartirFotos}
                      tema={config.tema}
                    />
                  </section>
                )}

                {config.modulos.rsvp && (
                  <section
                    id="rsvp"
                    className="relative overflow-hidden pt-0 pb-12 px-4 text-center"
                  >
                    <div
                      className="absolute inset-0 bg-cover bg-center opacity-95 pointer-events-none z-0"
                      style={{
                        backgroundImage: tema.footerTemplateUrl
                          ? `url('${tema.footerTemplateUrl}')`
                          : undefined,
                      }}
                    />
                    <div>
                      <RSVPForm general={config.general} tema={config.tema} />
                    </div>
                  </section>
                )}
              </div>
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
      </main>
    </>
  );
}

export default App;