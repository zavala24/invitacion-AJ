import React from 'react';
import type { InvitacionConfig } from '../types/invitacion';

interface CanvaHeroProps {
  config: InvitacionConfig;
}

export const CanvaHero: React.FC<CanvaHeroProps> = ({ config }) => {
  const heroImagen = config.media?.fotoHero || '/AJ-wedding.png';

  return (
    <div className="relative w-full min-h-[640px] overflow-hidden select-none">
      <div
        className="w-full h-full min-h-[640px] bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url('${heroImagen}')` }}
      />
    </div>
  );
};