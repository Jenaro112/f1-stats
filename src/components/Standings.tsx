'use client';

import { useLayoutEffect, useRef, useState, type KeyboardEvent } from 'react';
import { TeamChip } from './ui';
import Expandable from './Expandable';

export interface StandingRow {
  id: string;
  position: number;
  name: string;
  detail: string;
  teamId: string;
  points: number;
  wins: number;
}

interface StandingsProps {
  drivers: StandingRow[];
  constructors: StandingRow[];
  round: number;
}

const TABS = [
  { id: 'pilotos', label: 'Pilotos' },
  { id: 'constructores', label: 'Constructores' },
] as const;

type TabId = (typeof TABS)[number]['id'];

const VISIBLE = 10;

function Rows({ rows, leaderPoints, offset = 0 }: { rows: StandingRow[]; leaderPoints: number; offset?: number }) {
  return (
    <ol start={offset + 1}>
      {rows.map((row, index) => {
        const ratio = leaderPoints > 0 ? row.points / leaderPoints : 0;
        const gap = leaderPoints - row.points;
        const leader = row.position === 1;
        return (
          <li
            key={row.id}
            className="grid grid-cols-[2.5rem_minmax(0,1fr)_auto] items-center gap-x-3 border-b border-paper-line py-3.5 sm:grid-cols-[3rem_minmax(0,15rem)_minmax(0,1fr)_3rem_4rem_4.5rem] sm:gap-x-5"
          >
            <span className={`num type-wide text-[20px] font-[800] ${leader ? 'text-signal-deep' : ''}`}>{row.position}</span>
            <span className="flex min-w-0 items-center gap-3">
              <TeamChip teamId={row.teamId} />
              <span className="min-w-0">
                <span className="block truncate font-semibold">{row.name}</span>
                <span className="block truncate text-[13px] text-paper-mute">{row.detail}</span>
              </span>
            </span>
            {/* Longitud exacta: puntos / puntos del líder */}
            <span aria-hidden="true" className="relative hidden h-[6px] bg-paper-2 sm:block">
              <span
                className={`qty-bar absolute inset-y-0 left-0 w-full ${leader ? 'bg-signal' : 'bg-paper-ink'}`}
                style={{ ['--v' as string]: ratio, ['--i' as string]: index }}
              />
            </span>
            <span className="num hidden text-right text-[15px] text-paper-mute sm:block">{row.wins > 0 ? row.wins : '–'}</span>
            <span className="num hidden text-right text-[15px] text-paper-mute sm:block">{leader ? 'Líder' : `−${gap}`}</span>
            <span className="num type-wide text-right text-[19px] font-[800]">{row.points}</span>
          </li>
        );
      })}
    </ol>
  );
}

function Panel({ rows, tone }: { rows: StandingRow[]; tone: 'drivers' | 'constructors' }) {
  const leaderPoints = rows[0]?.points ?? 0;
  // Si sólo quedarían una o dos filas ocultas, se muestran todas
  const cut = rows.length - VISIBLE <= 2 ? rows.length : VISIBLE;
  const top = rows.slice(0, cut);
  const more = rows.slice(cut);
  return (
    <div>
      <div
        aria-hidden="true"
        className="label grid grid-cols-[2.5rem_minmax(0,1fr)_auto] gap-x-3 border-b border-paper-ink py-2.5 text-[11px] text-paper-mute sm:grid-cols-[3rem_minmax(0,15rem)_minmax(0,1fr)_3rem_4rem_4.5rem] sm:gap-x-5"
      >
        <span>Pos</span>
        <span>{tone === 'drivers' ? 'Piloto' : 'Escudería'}</span>
        <span className="hidden sm:block">Puntos respecto al líder</span>
        <span className="hidden text-right sm:block">Vict.</span>
        <span className="hidden text-right sm:block">Dif.</span>
        <span className="text-right">Pts</span>
      </div>
      <Rows rows={top} leaderPoints={leaderPoints} />
      {more.length > 0 ? (
        <Expandable tone="paper" moreLabel={`Ver los ${rows.length}`} lessLabel="Mostrar sólo el top 10">
          <Rows rows={more} leaderPoints={leaderPoints} offset={cut} />
        </Expandable>
      ) : null}
    </div>
  );
}

export default function Standings({ drivers, constructors, round }: StandingsProps) {
  const [tab, setTab] = useState<TabId>('pilotos');
  const listRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef(new Map<TabId, HTMLButtonElement>());
  const [clip, setClip] = useState('inset(0 100% 0 0)');

  // Recorta la copia "activa" de las pestañas para que sólo se vea la seleccionada
  useLayoutEffect(() => {
    const measure = () => {
      const list = listRef.current;
      const button = tabRefs.current.get(tab);
      if (!list || !button) return;
      const left = button.offsetLeft;
      const right = list.offsetWidth - (button.offsetLeft + button.offsetWidth);
      setClip(`inset(0 ${right}px 0 ${left}px)`);
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [tab]);

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    event.preventDefault();
    const index = TABS.findIndex((item) => item.id === tab);
    const next = TABS[(index + (event.key === 'ArrowRight' ? 1 : -1) + TABS.length) % TABS.length].id;
    setTab(next);
    tabRefs.current.get(next)?.focus();
  };

  const rows = tab === 'pilotos' ? drivers : constructors;

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div ref={listRef} className="relative inline-flex border border-paper-ink">
          <div role="tablist" aria-label="Tipo de clasificación" className="flex">
            {TABS.map((item) => (
              <button
                key={item.id}
                ref={(node) => {
                  if (node) tabRefs.current.set(item.id, node);
                }}
                type="button"
                role="tab"
                id={`tab-${item.id}`}
                aria-selected={tab === item.id}
                aria-controls={`panel-${item.id}`}
                tabIndex={tab === item.id ? 0 : -1}
                onClick={() => setTab(item.id)}
                onKeyDown={onKeyDown}
                className="label h-11 px-5 text-[13px] text-paper-ink transition-transform duration-150 ease-[var(--ease-out)] active:scale-[0.97]"
              >
                {item.label}
              </button>
            ))}
          </div>
          {/* Copia invertida recortada: el color cambia de forma continua */}
          <div aria-hidden="true" className="tab-clip pointer-events-none absolute inset-0 flex bg-paper-ink" style={{ clipPath: clip }}>
            {TABS.map((item) => (
              <span key={item.id} className="label flex h-11 items-center px-5 text-[13px] text-paper">
                {item.label}
              </span>
            ))}
          </div>
        </div>
        <p className="label text-paper-mute">Tras la ronda {round}</p>
      </div>

      <div
        key={tab}
        role="tabpanel"
        id={`panel-${tab}`}
        aria-labelledby={`tab-${tab}`}
        className="panel-in mt-8"
      >
        <Panel rows={rows} tone={tab === 'pilotos' ? 'drivers' : 'constructors'} />
      </div>
    </div>
  );
}
