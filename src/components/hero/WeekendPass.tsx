'use client';

import type { Session } from '../../lib/types';
import type { CircuitShape } from '../../lib/circuits';
import { useHydrated, useNow } from '../../lib/clock';

interface WeekendPassProps {
  round: number;
  total: number;
  raceName: string;
  circuitName: string;
  sessions: Session[];
  track: CircuitShape | null;
  serverNow: number;
}

type SessionState = 'done' | 'live' | 'next' | 'pending';

function sessionStates(sessions: Session[], now: number): SessionState[] {
  let nextAssigned = false;
  return sessions.map((session) => {
    const start = Date.parse(session.start);
    const end = start + session.minutes * 60_000;
    if (now >= end) return 'done';
    if (now >= start) {
      nextAssigned = true;
      return 'live';
    }
    if (!nextAssigned) {
      nextAssigned = true;
      return 'next';
    }
    return 'pending';
  });
}

const STATE_LABEL: Record<SessionState, string> = {
  done: 'Finalizada',
  live: 'En directo',
  next: 'Siguiente',
  pending: 'Pendiente',
};

/** El estado se lee en la forma de la línea, no sólo en el color. */
function StateLine({ state }: { state: SessionState }) {
  if (state === 'pending') {
    return <span aria-hidden="true" className="block h-[2px] w-4" style={{ backgroundImage: 'linear-gradient(90deg, var(--color-dim) 0 3px, transparent 3px 6px)', backgroundSize: '6px 2px' }} />;
  }
  if (state === 'done') {
    return <span aria-hidden="true" className="block h-[2px] w-4 bg-dim" />;
  }
  return <span aria-hidden="true" className={`block h-[6px] w-4 bg-signal ${state === 'live' ? 'live-dot' : ''}`} />;
}

function formatters(hydrated: boolean) {
  // En el servidor (y al hidratar) se muestra UTC; después, la hora local del visitante.
  const timeZone = hydrated ? undefined : 'UTC';
  const day = new Intl.DateTimeFormat('es-ES', { weekday: 'short', day: 'numeric', timeZone });
  const time = new Intl.DateTimeFormat('es-ES', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone });
  const zone = hydrated ? Intl.DateTimeFormat().resolvedOptions().timeZone.replace(/_/g, ' ') : 'UTC';
  return { day, time, zone };
}

export default function WeekendPass({ round, total, raceName, circuitName, sessions, track, serverNow }: WeekendPassProps) {
  const now = useNow(serverNow);
  const hydrated = useHydrated();
  const states = sessionStates(sessions, now);
  const { day, time, zone } = formatters(hydrated);
  const [startX, startY] = track ? track.d.slice(1, track.d.indexOf('L')).split(' ') : ['0', '0'];

  return (
    <article
      aria-label={`Horario del ${raceName}`}
      className="hero-pass relative border border-line-strong bg-plate/95 text-bone shadow-[0_30px_80px_-20px_rgb(0_0_0/0.7)]"
    >
      {/* Ranura de la credencial */}
      <span aria-hidden="true" className="absolute left-1/2 top-3 h-[7px] w-10 -translate-x-1/2 rounded-full bg-carbon ring-1 ring-line-strong" />

      <div className="flex items-start justify-between gap-4 px-6 pt-8">
        <div className="min-w-0">
          <p className="label text-mute">Pase de fin de semana</p>
          <p className="mt-2 truncate text-[15px] font-semibold">{circuitName}</p>
        </div>
        <p className="type-wide num text-right leading-none">
          <span className="block text-[40px] font-[900] tracking-[-0.02em]">R{round}</span>
          <span className="label mt-1 block text-mute">de {total}</span>
        </p>
      </div>

      {track ? (
        <div className="px-6 pt-4">
          <svg
            viewBox={`0 0 ${track.width} ${track.height}`}
            className="h-auto w-full max-h-[150px]"
            role="img"
            aria-label={`Trazado del circuito ${circuitName}`}
          >
            <path
              id="track-path"
              d={track.d}
              pathLength={1}
              fill="none"
              stroke="currentColor"
              strokeOpacity={0.55}
              strokeWidth={1.6}
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
              className="track-line"
            />
            <g className="track-runner">
              <circle r={4.5} fill="var(--color-signal)">
                <animateMotion dur="14s" begin="2.4s" repeatCount="indefinite" rotate="auto">
                  <mpath href="#track-path" />
                </animateMotion>
              </circle>
            </g>
            <circle className="track-static" r={4.5} cx={startX} cy={startY} fill="var(--color-signal)" />
          </svg>
        </div>
      ) : null}

      <div className="perforation mx-6 mt-5" aria-hidden="true" />

      <ol className="px-6 py-3">
        {sessions.map((session, index) => {
          const state = states[index];
          const date = new Date(session.start);
          const emphasis = state === 'next' || state === 'live';
          return (
            <li
              key={session.key}
              style={{ ['--i' as string]: index }}
              className={`grid grid-cols-[16px_1fr_auto_auto] items-center gap-x-4 border-b border-line py-3 last:border-b-0 ${
                state === 'done' ? 'text-dim' : ''
              }`}
            >
              <StateLine state={state} />
              <span className={`min-w-0 truncate text-[15px] ${emphasis ? 'font-semibold text-bone' : 'font-medium'}`}>
                {session.label}
                <span className="sr-only">: {STATE_LABEL[state]}</span>
              </span>
              <span className={`label ${state === 'done' ? 'text-dim' : 'text-mute'}`}>{day.format(date).replace(',', '')}</span>
              <time
                dateTime={session.start}
                className={`num w-[3.25rem] text-right text-[15px] font-semibold ${emphasis ? 'text-signal-ink' : ''}`}
              >
                {time.format(date)}
              </time>
            </li>
          );
        })}
      </ol>

      <p className="label flex items-center justify-between border-t border-line px-6 py-3 text-dim">
        <span>Hora local</span>
        <span className="normal-case tracking-[0.04em]">{zone}</span>
      </p>
    </article>
  );
}
