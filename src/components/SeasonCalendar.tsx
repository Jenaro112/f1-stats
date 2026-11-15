'use client';

import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { teamColor } from '../lib/teams';

export interface CalendarEntry {
  round: number;
  name: string;
  place: string;
  circuitName: string;
  country: string;
  start: string;
  dateLabel: string;
  hasSprint: boolean;
  status: 'done' | 'next' | 'pending';
  winner: { code: string; familyName: string; teamId: string; teamName: string; grid: number } | null;
}

interface SeasonCalendarProps {
  entries: CalendarEntry[];
  initialRound: number;
}

const MONTHS = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
const DAY = 86_400_000;

export default function SeasonCalendar({ entries, initialRound }: SeasonCalendarProps) {
  const [selected, setSelected] = useState(initialRound);
  const stripRef = useRef<HTMLDivElement>(null);
  const buttonRefs = useRef(new Map<number, HTMLButtonElement>());

  // Eje temporal: una semana de margen a cada lado
  const first = Date.parse(entries[0]?.start ?? '') - 7 * DAY;
  const last = Date.parse(entries[entries.length - 1]?.start ?? '') + 7 * DAY;
  const span = Math.max(1, last - first);
  const position = (iso: string) => ((Date.parse(iso) - first) / span) * 100;

  const months: Array<{ label: string; left: number }> = [];
  const cursor = new Date(first);
  cursor.setUTCDate(1);
  cursor.setUTCMonth(cursor.getUTCMonth() + 1);
  while (cursor.getTime() < last) {
    months.push({ label: MONTHS[cursor.getUTCMonth()], left: ((cursor.getTime() - first) / span) * 100 });
    cursor.setUTCMonth(cursor.getUTCMonth() + 1);
  }

  // En pantallas estrechas, centrar la próxima carrera en la tira
  useEffect(() => {
    const strip = stripRef.current;
    const button = buttonRefs.current.get(initialRound);
    if (!strip || !button || strip.scrollWidth <= strip.clientWidth) return;
    strip.scrollLeft = button.offsetLeft - strip.clientWidth / 2;
  }, [initialRound]);

  const select = (round: number, focus = false) => {
    setSelected(round);
    if (focus) {
      const button = buttonRefs.current.get(round);
      button?.focus();
      button?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    }
  };

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const map: Record<string, number> = { ArrowRight: 1, ArrowLeft: -1, Home: -Infinity, End: Infinity };
    if (!(event.key in map)) return;
    event.preventDefault();
    const step = map[event.key];
    const nextIndex = Number.isFinite(step) ? Math.min(entries.length - 1, Math.max(0, index + step)) : step > 0 ? entries.length - 1 : 0;
    select(entries[nextIndex].round, true);
  };

  const entry = entries.find((item) => item.round === selected) ?? entries[0];
  if (!entry) return null;

  return (
    <div>
      <div ref={stripRef} className="scroll-strip -mx-[var(--gutter)] overflow-x-auto px-[var(--gutter)]">
        <div
          role="toolbar"
          aria-label="Carreras de la temporada, en su fecha"
          className="relative h-[176px] min-w-[1180px]"
        >
          {/* Línea base y meses */}
          <span aria-hidden="true" className="absolute inset-x-0 top-[112px] h-px bg-line-strong" />
          {months.map((month) => (
            <span
              key={`${month.label}-${month.left}`}
              aria-hidden="true"
              className="label absolute top-[150px] -translate-x-0 border-l border-line pl-2 text-[11px] text-dim"
              style={{ left: `${month.left}%` }}
            >
              {month.label}
            </span>
          ))}

          {entries.map((item, index) => {
            const isSelected = item.round === selected;
            const left = position(item.start);
            return (
              <button
                key={item.round}
                ref={(node) => {
                  if (node) buttonRefs.current.set(item.round, node);
                  else buttonRefs.current.delete(item.round);
                }}
                type="button"
                tabIndex={isSelected ? 0 : -1}
                aria-pressed={isSelected}
                aria-label={`Ronda ${item.round}, ${item.name}, ${item.dateLabel}${
                  item.winner ? `, ganó ${item.winner.familyName}` : item.status === 'next' ? ', próxima carrera' : ''
                }`}
                onClick={() => select(item.round)}
                onKeyDown={(event) => onKeyDown(event, index)}
                className="group absolute top-0 flex h-[144px] w-7 -translate-x-1/2 flex-col items-center"
                style={{ left: `${left}%` }}
              >
                <span
                  className={`label num text-[11px] transition-colors duration-200 ${
                    isSelected ? 'text-bone' : item.status === 'next' ? 'text-signal-ink' : 'text-dim group-hover:text-mute'
                  }`}
                >
                  {item.round}
                </span>
                {/* Marca: sólida = disputada, roja = siguiente, discontinua = pendiente */}
                <span className="relative mt-2 flex h-[86px] w-full justify-center">
                  {item.status === 'pending' ? (
                    <span
                      aria-hidden="true"
                      className={`block h-full w-px transition-opacity duration-200 ${isSelected ? 'opacity-100' : 'opacity-60 group-hover:opacity-100'}`}
                      style={{ backgroundImage: 'linear-gradient(180deg, var(--color-mute) 0 4px, transparent 4px 8px)', backgroundSize: '1px 8px' }}
                    />
                  ) : item.status === 'next' ? (
                    <span aria-hidden="true" className="block h-full w-[3px] bg-signal" />
                  ) : (
                    <span
                      aria-hidden="true"
                      className={`block w-px origin-bottom self-end transition-[transform,background-color] duration-300 ease-[var(--ease-out)] ${
                        isSelected ? 'bg-bone' : 'bg-mute group-hover:bg-bone'
                      }`}
                      style={{ height: '100%', transform: isSelected ? 'scaleY(1)' : 'scaleY(0.72)' }}
                    />
                  )}
                  {isSelected ? (
                    <span aria-hidden="true" className="absolute -bottom-[4px] h-[7px] w-[7px] bg-signal" />
                  ) : null}
                </span>
                {item.winner ? (
                  <span className="mt-[14px] flex flex-col items-center gap-1">
                    <span aria-hidden="true" className="block h-[3px] w-4" style={{ background: teamColor(item.winner.teamId) }} />
                    <span className={`label text-[10px] tracking-[0.04em] ${isSelected ? 'text-bone' : 'text-mute'}`}>
                      {item.winner.code}
                    </span>
                  </span>
                ) : item.status === 'next' ? (
                  <span className="mt-[14px] flex flex-col items-center gap-1">
                    <span aria-hidden="true" className="block h-[3px] w-4 bg-signal" />
                    <span className="label text-[10px] tracking-[0.04em] text-signal-ink">Próx.</span>
                  </span>
                ) : null}
              </button>
            );
          })}
        </div>
      </div>

      {/* Detalle de la carrera seleccionada */}
      <div aria-live="polite" className="mt-8 border-t border-line pt-8">
        <div key={entry.round} className="panel-in grid gap-8 md:grid-cols-12 md:gap-6">
          <div className="md:col-span-7">
            <p className="label flex flex-wrap items-center gap-x-3 gap-y-1 text-mute">
              <span className="num">Ronda {entry.round}</span>
              <span aria-hidden="true">·</span>
              <span>{entry.dateLabel}</span>
              {entry.hasSprint ? (
                <span className="border border-line-strong px-1.5 py-0.5 text-bone">Sprint</span>
              ) : null}
            </p>
            <h3 className="display mt-4 text-[clamp(2rem,4.6vw,3.5rem)]">{entry.place}</h3>
            <p className="mt-3 text-mute">
              {entry.name} · {entry.circuitName}
            </p>
          </div>

          <div className="md:col-span-5 md:border-l md:border-line md:pl-8">
            {entry.winner ? (
              <>
                <p className="label text-mute">Ganador</p>
                <p className="mt-3 flex items-center gap-3">
                  <span aria-hidden="true" className="block h-8 w-[3px]" style={{ background: teamColor(entry.winner.teamId) }} />
                  <span>
                    <span className="block text-[22px] font-bold leading-tight">{entry.winner.familyName}</span>
                    <span className="text-[14px] text-mute">
                      {entry.winner.teamName} · salió {entry.winner.grid === 1 ? 'desde la pole' : `${entry.winner.grid}.º`}
                    </span>
                  </span>
                </p>
              </>
            ) : entry.status === 'next' ? (
              <>
                <p className="label text-signal-ink">Próxima carrera</p>
                <p className="mt-3 max-w-[40ch] text-mute">
                  Horario completo y cuenta atrás en la parte superior de la página.
                </p>
                <a href="#proximo" className="link-draw label mt-4 inline-block text-bone">
                  Ir al horario
                </a>
              </>
            ) : (
              <>
                <p className="label text-mute">Pendiente</p>
                <p className="mt-3 max-w-[40ch] text-mute">
                  {entry.hasSprint ? 'Fin de semana con formato sprint: clasificación sprint, sprint, clasificación y carrera.' : 'Fin de semana clásico: tres sesiones libres, clasificación y carrera.'}
                </p>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
