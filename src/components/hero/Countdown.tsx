'use client';

import { useNow } from '../../lib/clock';

interface CountdownProps {
  target: string;
  serverNow: number;
}

const UNITS = [
  { key: 'd', label: 'Días' },
  { key: 'h', label: 'Horas' },
  { key: 'm', label: 'Min' },
  { key: 's', label: 'Seg' },
] as const;

function split(ms: number) {
  const total = Math.max(0, Math.floor(ms / 1000));
  return {
    d: Math.floor(total / 86400),
    h: Math.floor((total % 86400) / 3600),
    m: Math.floor((total % 3600) / 60),
    s: total % 60,
  };
}

/** Un dígito que rueda desde abajo cuando cambia (key = valor). */
function Digits({ value }: { value: string }) {
  return (
    <>
      {value.split('').map((char, index) => (
        <span key={`${index}-${char}`} className="digit">
          {char}
        </span>
      ))}
    </>
  );
}

export default function Countdown({ target, serverNow }: CountdownProps) {
  const now = useNow(serverNow);
  const remaining = Date.parse(target) - now;
  const parts = split(remaining);

  if (remaining <= 0) {
    return (
      <p className="flex items-center gap-3 text-[clamp(1.5rem,3vw,2.25rem)] font-[800] uppercase type-wide">
        <span className="live-dot h-3 w-3 rounded-full bg-signal" aria-hidden="true" />
        Carrera en curso
      </p>
    );
  }

  const spoken = `${parts.d} días, ${parts.h} horas y ${parts.m} minutos para la salida`;

  return (
    <div>
      <p className="sr-only" aria-live="off">
        {spoken}
      </p>
      <div aria-hidden="true" className="flex items-start">
        {UNITS.map((unit, index) => {
          const value = String(parts[unit.key]).padStart(2, '0');
          return (
            <div key={unit.key} className="flex items-start">
              {index > 0 ? (
                <span className="mx-[0.12em] translate-y-[0.06em] text-[clamp(2.25rem,5.4vw,4.75rem)] font-[300] leading-none text-dim">
                  :
                </span>
              ) : null}
              <div className="flex flex-col">
                <span className="num type-wide overflow-hidden text-[clamp(2.25rem,5.4vw,4.75rem)] font-[800] leading-[0.95] tracking-[-0.02em]">
                  <Digits value={value} />
                </span>
                <span className="label mt-2 text-mute">{unit.label}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
