import React from 'react';

interface FloralDividerProps {
  src?: string;
}

export const FloralDivider: React.FC<FloralDividerProps> = ({ src }) => {
  if (!src) return null;

  return (
    <div className="relative z-30 w-full -mt-12 -mb-12 overflow-hidden pointer-events-none select-none">
      <img
        src={src}
        alt=""
        aria-hidden="true"
        className="w-full h-auto object-contain block scale-[1.03]"
      />
    </div>
  );
};