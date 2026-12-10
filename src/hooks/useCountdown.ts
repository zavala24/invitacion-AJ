import { useState, useEffect } from 'react';

export interface CountdownValues {
  dias: string;
  horas: string;
  minutos: string;
  segundos: string;
}

const padZero = (value: number): string => (value < 10 ? `0${value}` : `${value}`);

export function useCountdown(fechaIso: string): CountdownValues {
  const targetDate = new Date(fechaIso).getTime();

  const [timeLeft, setTimeLeft] = useState<CountdownValues>({
    dias: '00',
    horas: '00',
    minutos: '00',
    segundos: '00',
  });

  useEffect(() => {
    const actualizarContador = () => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference > 0) {
        const d = Math.floor(difference / (1000 * 60 * 60 * 24));
        const h = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const m = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const s = Math.floor((difference % (1000 * 60)) / 1000);

        setTimeLeft({
          dias: padZero(d),
          horas: padZero(h),
          minutos: padZero(m),
          segundos: padZero(s),
        });
      } else {
        setTimeLeft({ dias: '00', horas: '00', minutos: '00', segundos: '00' });
      }
    };

    actualizarContador();
    const interval = setInterval(actualizarContador, 1000);
    return () => clearInterval(interval);
  }, [targetDate]);

  return timeLeft;
}