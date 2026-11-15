// src/app/page.tsx
import { getSeasonData } from '../services/f1-api';
import {
  constructorTitle,
  driverTitle,
  findNextRace,
  formatDay,
  fullName,
  raceName,
  racePlace,
} from '../lib/season';
import { teamName } from '../lib/teams';
import SiteNav from '../components/SiteNav';
import Hero from '../components/hero/Hero';
import SeasonCalendar, { type CalendarEntry } from '../components/SeasonCalendar';
import LastRace from '../components/LastRace';
import Standings, { type StandingRow } from '../components/Standings';
import TitleFight from '../components/TitleFight';
import TeamGrid from '../components/TeamGrid';
import SiteFooter from '../components/SiteFooter';
import RevealObserver from '../components/RevealObserver';
import { SectionHeader } from '../components/ui';

// La página se regenera cada 30 minutos con los datos de la API.
export const revalidate = 1800;

export default async function Home() {
  const data = await getSeasonData();
  const now = Date.parse(data.fetchedAt);
  const nextRace = findNextRace(data.races, now);
  const totalRounds = data.races.length;
  const completed = data.winners.length;

  const winnersByRound = new Map(data.winners.map((winner) => [winner.round, winner]));
  const calendar: CalendarEntry[] = data.races.map((race) => {
    const winner = winnersByRound.get(race.round);
    return {
      round: race.round,
      name: raceName(race.circuitId, race.name),
      place: racePlace(race.circuitId, race.locality),
      circuitName: race.circuitName,
      country: race.country,
      start: race.start,
      dateLabel: formatDay(race.start),
      hasSprint: race.hasSprint,
      status: winner ? 'done' : race.round === nextRace?.round ? 'next' : 'pending',
      winner: winner
        ? {
            code: winner.code,
            familyName: winner.familyName,
            teamId: winner.teamId,
            teamName: teamName(winner.teamId),
            grid: winner.grid,
          }
        : null,
    };
  });

  const driverRows: StandingRow[] = data.drivers.map((driver) => ({
    id: driver.driverId,
    position: driver.position,
    name: fullName(driver),
    detail: teamName(driver.teamId, driver.teamName),
    teamId: driver.teamId,
    points: driver.points,
    wins: driver.wins,
  }));

  const constructorRows: StandingRow[] = data.constructors.map((team) => ({
    id: team.teamId,
    position: team.position,
    name: teamName(team.teamId, team.name),
    detail: data.drivers
      .filter((driver) => driver.teamId === team.teamId)
      .slice(0, 2)
      .map((driver) => driver.familyName)
      .join(' · '),
    teamId: team.teamId,
    points: team.points,
    wins: team.wins,
  }));

  return (
    <>
      <a
        href="#calendario"
        className="label sr-only z-[60] bg-signal px-4 py-3 text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Saltar al contenido
      </a>
      <SiteNav season={data.season} completed={completed} total={totalRounds} />

      <main>
        <Hero race={nextRace} lastRace={data.lastRace} totalRounds={totalRounds} serverNow={now} />

        <section id="calendario" aria-labelledby="calendario-title" className="py-[var(--section-y)]">
          <div className="shell">
            <SectionHeader
              id="calendario"
              title="Calendario"
              intro={`${totalRounds} carreras de ${formatDay(data.races[0]?.start ?? '')} a ${formatDay(
                data.races[totalRounds - 1]?.start ?? '',
              )}. Cada marca está en su fecha real; las disputadas llevan el nombre del ganador.`}
            />
            <div data-reveal>
              <SeasonCalendar entries={calendar} initialRound={nextRace?.round ?? calendar[calendar.length - 1]?.round ?? 1} />
            </div>
          </div>
        </section>

        {data.lastRace ? <LastRace race={data.lastRace} drivers={data.drivers} /> : null}

        <section id="mundial" aria-labelledby="mundial-title" className="bg-paper py-[var(--section-y)] text-paper-ink">
          <div className="shell">
            <SectionHeader
              id="mundial"
              tone="paper"
              title="Mundial"
              intro="Clasificación de pilotos y constructores. La barra mide los puntos de cada uno frente a los del líder."
            />
            <div data-reveal>
              <Standings drivers={driverRows} constructors={constructorRows} round={data.standingsRound} />
            </div>
          </div>
        </section>

        <TitleFight
          drivers={driverTitle(data)}
          constructors={constructorTitle(data, teamName)}
          winners={data.winners}
          driverList={data.drivers}
          completed={completed}
        />

        <TeamGrid constructors={data.constructors} drivers={data.drivers} />
      </main>

      <SiteFooter season={data.season} live={data.live} round={data.standingsRound} />
      <RevealObserver />
    </>
  );
}
