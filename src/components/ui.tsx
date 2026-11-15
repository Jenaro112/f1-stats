// Piezas pequeñas compartidas por todas las secciones.

import type { ReactNode } from 'react';
import { teamColor } from '../lib/teams';

/** Chip cuadrado con el color de la escudería (la "zona" de la credencial). */
export function TeamChip({ teamId, size = 10 }: { teamId: string; size?: number }) {
  return (
    <span
      aria-hidden="true"
      className="inline-block shrink-0"
      style={{
        width: size,
        height: size,
        background: teamColor(teamId),
        boxShadow: 'inset 0 0 0 1px rgb(0 0 0 / 0.25)',
      }}
    />
  );
}

interface SectionHeaderProps {
  id: string;
  title: ReactNode;
  intro?: ReactNode;
  aside?: ReactNode;
  tone?: 'dark' | 'paper';
}

/** Titular de sección: expandida gigante + filete de sector que se dibuja. */
export function SectionHeader({ id, title, intro, aside, tone = 'dark' }: SectionHeaderProps) {
  const paper = tone === 'paper';
  return (
    <header data-reveal className="mb-10 md:mb-14">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="min-w-0">
          <h2 id={`${id}-title`} className="display text-[clamp(2.5rem,7vw,5.5rem)]">
            {title}
          </h2>
          {intro ? (
            <p className={`mt-5 max-w-[56ch] text-[17px] leading-relaxed ${paper ? 'text-paper-mute' : 'text-mute'}`}>
              {intro}
            </p>
          ) : null}
        </div>
        {aside ? <div className="shrink-0">{aside}</div> : null}
      </div>
      <div className={`mt-8 flex items-center gap-3 ${paper ? 'text-paper-ink' : 'text-line-strong'}`}>
        <span className="sector-rule flex-1" />
        <span aria-hidden="true" className="h-[7px] w-[7px] bg-signal" />
      </div>
    </header>
  );
}

export function ArrowRight({ className = '' }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" width="18" height="18" className={className}>
      <path d="M3 10h13M11 4.5 16.5 10 11 15.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square" />
    </svg>
  );
}

/** Flecha de posiciones ganadas / perdidas. */
export function Delta({ value }: { value: number }) {
  if (value === 0) {
    return (
      <span className="num inline-flex w-10 items-center justify-end gap-1 text-dim" aria-label="Sin cambios">
        <svg aria-hidden="true" viewBox="0 0 10 10" width="9" height="9">
          <path d="M1.5 5h7" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      </span>
    );
  }
  const up = value > 0;
  return (
    <span
      className={`num inline-flex w-10 items-center justify-end gap-1 text-[13px] font-semibold ${up ? 'text-[#4fd18b]' : 'text-signal-ink'}`}
      aria-label={up ? `Gana ${value} posiciones` : `Pierde ${Math.abs(value)} posiciones`}
    >
      <svg aria-hidden="true" viewBox="0 0 10 10" width="9" height="9" style={{ transform: up ? undefined : 'rotate(180deg)' }}>
        <path d="M5 1.5 9 8H1z" fill="currentColor" />
      </svg>
      {Math.abs(value)}
    </span>
  );
}
