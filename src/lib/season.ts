// Datos derivados de la temporada: próxima carrera, matemáticas del título
// y las claves de la última carrera. Todo se calcula a partir de la API;
// aquí no se inventa ningún dato.

import type { DriverStanding, Race, RaceWithResults, SeasonData } from './types';

/* ------------------------------------------------------------------ */
/* Nombres en español                                                  */
/* ------------------------------------------------------------------ */

const RACE_ES: Record<string, { name: string; place: string }> = {
  albert_park: { name: 'GP de Australia', place: 'Melbourne' },
  shanghai: { name: 'GP de China', place: 'Shanghái' },
  suzuka: { name: 'GP de Japón', place: 'Suzuka' },
  bahrain: { name: 'GP de Baréin', place: 'Sakhir' },
  jeddah: { name: 'GP de Arabia Saudí', place: 'Yeda' },
  miami: { name: 'GP de Miami', place: 'Miami' },
  villeneuve: { name: 'GP de Canadá', place: 'Montreal' },
  monaco: { name: 'GP de Mónaco', place: 'Mónaco' },
  catalunya: { name: 'GP de Barcelona', place: 'Barcelona' },
  red_bull_ring: { name: 'GP de Austria', place: 'Spielberg' },
  silverstone: { name: 'GP de Gran Bretaña', place: 'Silverstone' },
  spa: { name: 'GP de Bélgica', place: 'Spa' },
  hungaroring: { name: 'GP de Hungría', place: 'Budapest' },
  zandvoort: { name: 'GP de Países Bajos', place: 'Zandvoort' },
  monza: { name: 'GP de Italia', place: 'Monza' },
  madring: { name: 'GP de España', place: 'Madrid' },
  baku: { name: 'GP de Azerbaiyán', place: 'Bakú' },
  sepang: { name: 'GP de Baréin en Malasia', place: 'Sepang' },
  marina_bay: { name: 'GP de Singapur', place: 'Singapur' },
  americas: { name: 'GP de Estados Unidos', place: 'Austin' },
  rodriguez: { name: 'GP de Ciudad de México', place: 'México' },
  interlagos: { name: 'GP de Brasil', place: 'São Paulo' },
  vegas: { name: 'GP de Las Vegas', place: 'Las Vegas' },
  losail: { name: 'GP de Catar', place: 'Lusail' },
  yas_marina: { name: 'GP de Abu Dabi', place: 'Abu Dabi' },
};

export function raceName(circuitId: string, fallback: string): string {
  return RACE_ES[circuitId]?.name ?? fallback.replace('Grand Prix', 'GP');
}

export function racePlace(circuitId: string, fallback: string): string {
  return RACE_ES[circuitId]?.place ?? fallback;
}

/* ------------------------------------------------------------------ */
/* Calendario                                                          */
/* ------------------------------------------------------------------ */

/** Una carrera se considera "en curso" hasta 3 horas después de la salida. */
const RACE_WINDOW_MS = 3 * 60 * 60 * 1000;

export function findNextRace(races: Race[], now: number): Race | null {
  return races.find((race) => Date.parse(race.start) + RACE_WINDOW_MS > now) ?? null;
}

/* ------------------------------------------------------------------ */
/* Matemáticas del título                                              */
/* ------------------------------------------------------------------ */

// Reglamento vigente: 25 puntos por victoria, 8 por ganar el sprint; sin punto por vuelta rápida.
const MAX_RACE_DRIVER = 25;
const MAX_SPRINT_DRIVER = 8;
const MAX_RACE_TEAM = 25 + 18;
const MAX_SPRINT_TEAM = 8 + 7;

export interface TitleRace {
  leader: { name: string; teamId: string; points: number };
  chaser: { name: string; teamId: string; points: number };
  gap: number;
  maxRemaining: number;
  racesLeft: number;
  sprintsLeft: number;
  decided: boolean;
}

function remaining(data: SeasonData) {
  const left = data.races.filter((race) => race.round > data.standingsRound);
  return { racesLeft: left.length, sprintsLeft: left.filter((race) => race.hasSprint).length };
}

export function driverTitle(data: SeasonData): TitleRace | null {
  const [leader, chaser] = data.drivers;
  if (!leader || !chaser) return null;
  const { racesLeft, sprintsLeft } = remaining(data);
  const maxRemaining = racesLeft * MAX_RACE_DRIVER + sprintsLeft * MAX_SPRINT_DRIVER;
  const gap = leader.points - chaser.points;
  return {
    leader: { name: fullName(leader), teamId: leader.teamId, points: leader.points },
    chaser: { name: fullName(chaser), teamId: chaser.teamId, points: chaser.points },
    gap,
    maxRemaining,
    racesLeft,
    sprintsLeft,
    decided: gap > maxRemaining,
  };
}

export function constructorTitle(data: SeasonData, teamLabel: (id: string, fallback: string) => string): TitleRace | null {
  const [leader, chaser] = data.constructors;
  if (!leader || !chaser) return null;
  const { racesLeft, sprintsLeft } = remaining(data);
  const maxRemaining = racesLeft * MAX_RACE_TEAM + sprintsLeft * MAX_SPRINT_TEAM;
  const gap = leader.points - chaser.points;
  return {
    leader: { name: teamLabel(leader.teamId, leader.name), teamId: leader.teamId, points: leader.points },
    chaser: { name: teamLabel(chaser.teamId, chaser.name), teamId: chaser.teamId, points: chaser.points },
    gap,
    maxRemaining,
    racesLeft,
    sprintsLeft,
    decided: gap > maxRemaining,
  };
}

/* ------------------------------------------------------------------ */
/* Claves de la última carrera                                         */
/* ------------------------------------------------------------------ */

export interface Storyline {
  id: string;
  figure: string;
  figureLabel: string;
  title: string;
  body: string;
  teamId: string;
}

export function fullName(driver: Pick<DriverStanding, 'givenName' | 'familyName'>): string {
  return `${driver.givenName} ${driver.familyName}`;
}

export function shortName(driver: { givenName: string; familyName: string }): string {
  return `${driver.givenName.charAt(0)}. ${driver.familyName}`;
}

export function storylines(race: RaceWithResults, drivers: DriverStanding[]): Storyline[] {
  const results = race.results;
  const winner = results[0];
  if (!winner) return [];
  const place = racePlace(race.circuitId, race.locality);
  const stories: Storyline[] = [];

  const fromPole = winner.grid === 1;
  stories.push({
    id: 'winner',
    figure: 'P1',
    figureLabel: fromPole ? 'Desde la pole' : `Salió ${winner.grid}.º`,
    title: `${winner.familyName} gana en ${place}`,
    body: `${fullName(winner)} (${winner.teamName}) completa ${winner.laps} vueltas en ${winner.time ?? '—'}${
      fromPole ? ', tras salir desde la pole position' : `, remontando desde la ${winner.grid}.ª plaza de la parrilla`
    }.`,
    teamId: winner.teamId,
  });

  const climber = results
    .filter((r) => r.grid > 0 && r.position !== winner.position)
    .map((r) => ({ ...r, gained: r.grid - r.position }))
    .sort((a, b) => b.gained - a.gained)[0];
  if (climber && climber.gained >= 3) {
    stories.push({
      id: 'climber',
      figure: `+${climber.gained}`,
      figureLabel: 'Posiciones ganadas',
      title: `${climber.familyName}, de ${climber.grid}.º a ${climber.position}.º`,
      body: `La mayor remontada de la tarde: ${fullName(climber)} salió ${climber.grid}.º y cruzó la meta ${climber.position}.º, sumando ${climber.points} puntos.`,
      teamId: climber.teamId,
    });
  }

  const leader = drivers[0];
  const leaderResult = leader ? results.find((r) => r.code === leader.code) : undefined;
  if (leader && leaderResult && leaderResult.position !== 1) {
    stories.push({
      id: 'leader',
      figure: `P${leaderResult.position}`,
      figureLabel: 'Líder del mundial',
      title: `${leader.familyName} suma ${leaderResult.points} puntos`,
      body: `El líder del campeonato terminó ${leaderResult.position}.º y llega a ${leader.points} puntos, ${
        leader.points - (drivers[1]?.points ?? 0)
      } por delante de ${drivers[1]?.familyName ?? 'su perseguidor'}.`,
      teamId: leader.teamId,
    });
  }

  const fastest = results.find((r) => r.fastestLapRank === 1);
  if (fastest?.fastestLapTime) {
    stories.push({
      id: 'fastest',
      figure: fastest.fastestLapTime,
      figureLabel: 'Vuelta rápida',
      title: `Vuelta rápida para ${fastest.familyName}`,
      body: `${fullName(fastest)} marcó el mejor giro de la carrera y terminó ${fastest.position}.º.`,
      teamId: fastest.teamId,
    });
  }

  return stories;
}

/* ------------------------------------------------------------------ */
/* Formato                                                             */
/* ------------------------------------------------------------------ */

export function formatDay(iso: string): string {
  return new Intl.DateTimeFormat('es-ES', { day: 'numeric', month: 'short', timeZone: 'UTC' })
    .format(new Date(iso))
    .replace('.', '');
}

/** "20–22 nov" (en UTC, la fecha oficial del evento) */
export function formatRange(startIso: string, endIso: string): string {
  const start = new Date(startIso);
  const end = new Date(endIso);
  if (start.getUTCMonth() !== end.getUTCMonth()) return `${formatDay(startIso)} – ${formatDay(endIso)}`;
  return `${start.getUTCDate()}–${formatDay(endIso)}`;
}

export function formatLongDate(iso: string): string {
  return new Intl.DateTimeFormat('es-ES', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' }).format(
    new Date(iso),
  );
}
