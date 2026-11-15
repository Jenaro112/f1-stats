import type { DriverStanding, RaceResult, RaceWithResults } from '../lib/types';
import { formatLongDate, raceName, racePlace, storylines } from '../lib/season';
import { teamName } from '../lib/teams';
import { Delta, SectionHeader, TeamChip } from './ui';
import Expandable from './Expandable';

interface LastRaceProps {
  race: RaceWithResults;
  drivers: DriverStanding[];
}

const VISIBLE_ROWS = 10;

function resultTime(result: RaceResult, leaderLaps: number): string {
  const down = leaderLaps - result.laps;
  if (result.status === 'Lapped' || (result.status === 'Finished' && down > 0)) {
    return `+${Math.max(1, down)} ${down > 1 ? 'vueltas' : 'vuelta'}`;
  }
  if (result.status.startsWith('+')) return result.status.replace('Laps', 'vueltas').replace('Lap', 'vuelta');
  if (result.time) return result.time;
  if (result.status === 'Finished') return '—';
  return 'Abandono';
}

function ResultRows({ results, start, leaderLaps }: { results: RaceResult[]; start: number; leaderLaps: number }) {
  return (
    <ol start={start}>
      {results.map((result) => {
        const classified = /^\d+$/.test(result.positionText);
        const gained = result.grid > 0 && classified ? result.grid - result.position : 0;
        return (
          <li
            key={result.code}
            className="grid grid-cols-[2.25rem_minmax(0,1fr)_3rem_auto] items-center gap-x-3 border-b border-line py-3.5 sm:grid-cols-[2.75rem_minmax(0,1fr)_3.5rem_8rem_3rem] sm:gap-x-4"
          >
            <span className={`num type-wide text-[18px] font-[800] ${result.position === 1 ? 'text-signal-ink' : ''}`}>
              {classified ? result.position : <span className="label text-[11px] text-dim">{result.positionText === 'R' ? 'Ret' : result.positionText}</span>}
            </span>
            <span className="flex min-w-0 items-center gap-3">
              <TeamChip teamId={result.teamId} />
              <span className="min-w-0">
                <span className="block truncate font-semibold">
                  {result.givenName.charAt(0)}. {result.familyName}
                  {result.fastestLapRank === 1 ? (
                    <span className="label ml-2 align-middle text-[10px] text-[#c58cff]" title="Vuelta rápida">
                      VR
                    </span>
                  ) : null}
                </span>
                <span className="block truncate text-[13px] text-mute">{teamName(result.teamId, result.teamName)}</span>
              </span>
            </span>
            <Delta value={gained} />
            <span className="num text-right text-[14px] text-mute sm:text-[15px]">
              <span className="sm:hidden">{result.points > 0 ? `${result.points} pts` : resultTime(result, leaderLaps)}</span>
              <span className="hidden sm:inline">{resultTime(result, leaderLaps)}</span>
            </span>
            <span className="num hidden text-right font-semibold sm:block">{result.points > 0 ? result.points : ''}</span>
          </li>
        );
      })}
    </ol>
  );
}

export default function LastRace({ race, drivers }: LastRaceProps) {
  const stories = storylines(race, drivers);
  const [lead, ...rest] = stories;
  const top = race.results.slice(0, VISIBLE_ROWS);
  const more = race.results.slice(VISIBLE_ROWS);
  const leaderLaps = race.results[0]?.laps ?? 0;

  return (
    <section id="resultados" aria-labelledby="resultados-title" className="border-t border-line py-[var(--section-y)]">
      <div className="shell">
        <SectionHeader
          id="resultados"
          title={<>Resultados</>}
          intro={
            <>
              {raceName(race.circuitId, race.name)}, {racePlace(race.circuitId, race.locality)} ·{' '}
              <span className="first-letter:uppercase">{formatLongDate(race.start)}</span>. Las claves se generan a partir
              de la clasificación oficial.
            </>
          }
        />

        {/* Claves: una principal y el resto en filas */}
        {lead ? (
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
            <article data-reveal className="lg:col-span-7">
              <p className="flex items-center gap-4">
                <span className="display text-[clamp(5rem,13vw,6rem)] text-signal">{lead.figure}</span>
                <span className="label text-mute">{lead.figureLabel}</span>
              </p>
              <h3 className="display mt-6 text-[clamp(2rem,4.4vw,3.25rem)] leading-[0.95]">{lead.title}</h3>
              <p className="mt-5 max-w-[58ch] text-[17px] leading-relaxed text-mute">{lead.body}</p>
            </article>

            <ul className="lg:col-span-5">
              {rest.map((story, index) => (
                <li
                  key={story.id}
                  data-reveal
                  style={{ ['--i' as string]: index + 1 }}
                  className="border-t border-line py-6 first:border-t-0 first:pt-0 lg:first:pt-2"
                >
                  <p className="flex items-baseline justify-between gap-4">
                    <span className="num type-wide text-[clamp(1.5rem,3vw,2rem)] font-[900] leading-none tracking-[-0.02em]">
                      {story.figure}
                    </span>
                    <span className="label text-mute">{story.figureLabel}</span>
                  </p>
                  <div className="min-w-0">
                    <h3 className="mt-2 text-[19px] font-bold leading-snug">{story.title}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-mute">{story.body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        {/* Clasificación completa */}
        <div data-reveal className="mt-20">
          <div className="flex items-end justify-between gap-6 border-b border-line-strong pb-3">
            <h3 className="type-wide text-[20px] font-[800] uppercase tracking-[-0.01em]">Clasificación de carrera</h3>
            <p className="label hidden text-mute sm:block">{race.results.length} pilotos</p>
          </div>
          <div
            aria-hidden="true"
            className="label grid grid-cols-[2.25rem_minmax(0,1fr)_3rem_auto] gap-x-3 border-b border-line py-2.5 text-[11px] text-dim sm:grid-cols-[2.75rem_minmax(0,1fr)_3.5rem_8rem_3rem] sm:gap-x-4"
          >
            <span>Pos</span>
            <span>Piloto</span>
            <span className="text-right">Salida</span>
            <span className="text-right">
              <span className="sm:hidden">Pts</span>
              <span className="hidden sm:inline">Tiempo</span>
            </span>
            <span className="hidden text-right sm:block">Pts</span>
          </div>
          <ResultRows results={top} start={1} leaderLaps={leaderLaps} />
          {more.length > 0 ? (
            <Expandable moreLabel={`Ver los ${race.results.length} pilotos`} lessLabel="Mostrar sólo el top 10">
              <ResultRows results={more} start={VISIBLE_ROWS + 1} leaderLaps={leaderLaps} />
            </Expandable>
          ) : null}
          <p className="mt-4 text-[13px] text-dim">
            Salida: posiciones ganadas o perdidas respecto a la parrilla. VR: vuelta rápida.
          </p>
        </div>
      </div>
    </section>
  );
}
