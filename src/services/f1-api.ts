// src/services/f1-api.ts
// Datos de la temporada desde la API pública Jolpica (sucesora de Ergast).
// Cada petición tiene un respaldo local (src/lib/fallback) para que la web
// nunca se quede vacía si la API falla o tarda demasiado.

import type {
  ConstructorStanding,
  DriverStanding,
  Race,
  RaceResult,
  RaceWithResults,
  SeasonData,
  Session,
  SessionKey,
  Winner,
} from '../lib/types';

import scheduleFallback from '../lib/fallback/schedule.json';
import driverStandingsFallback from '../lib/fallback/driver-standings.json';
import constructorStandingsFallback from '../lib/fallback/constructor-standings.json';
import lastResultsFallback from '../lib/fallback/last-results.json';
import winnersFallback from '../lib/fallback/winners.json';

const BASE_URL = 'https://api.jolpi.ca/ergast/f1';
const REVALIDATE_SECONDS = 60 * 30;
const TIMEOUT_MS = 6000;

/* ------------------------------------------------------------------ */
/* Raw API shapes (only the fields we read)                            */
/* ------------------------------------------------------------------ */

interface ApiDateTime {
  date: string;
  time?: string;
}

interface ApiRace extends Partial<Record<ApiSessionField, ApiDateTime>> {
  season: string;
  round: string;
  raceName: string;
  date: string;
  time?: string;
  Circuit: {
    circuitId: string;
    circuitName: string;
    Location: { locality: string; country: string };
  };
  Results?: ApiResult[];
}

type ApiSessionField =
  | 'FirstPractice'
  | 'SecondPractice'
  | 'ThirdPractice'
  | 'SprintQualifying'
  | 'Sprint'
  | 'Qualifying';

interface ApiDriver {
  driverId: string;
  permanentNumber?: string;
  code?: string;
  givenName: string;
  familyName: string;
  nationality: string;
}

interface ApiConstructor {
  constructorId: string;
  name: string;
}

interface ApiResult {
  number: string;
  position: string;
  positionText: string;
  points: string;
  Driver: ApiDriver;
  Constructor: ApiConstructor;
  grid: string;
  laps: string;
  status: string;
  Time?: { time: string };
  FastestLap?: { rank?: string; Time?: { time: string } };
}

interface ApiEnvelope {
  MRData: {
    RaceTable?: { season: string; Races: ApiRace[] };
    StandingsTable?: {
      season: string;
      round?: string;
      StandingsLists: Array<{
        round: string;
        DriverStandings?: Array<{
          position?: string;
          points: string;
          wins: string;
          Driver: ApiDriver;
          Constructors: ApiConstructor[];
        }>;
        ConstructorStandings?: Array<{
          position?: string;
          points: string;
          wins: string;
          Constructor: ApiConstructor;
        }>;
      }>;
    };
  };
}

/* ------------------------------------------------------------------ */
/* Fetch with fallback                                                 */
/* ------------------------------------------------------------------ */

async function fetchWithFallback(
  path: string,
  fallback: unknown,
): Promise<{ data: ApiEnvelope; live: boolean }> {
  try {
    const response = await fetch(`${BASE_URL}/${path}`, {
      next: { revalidate: REVALIDATE_SECONDS },
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = (await response.json()) as ApiEnvelope;
    if (!data?.MRData) throw new Error('Respuesta sin MRData');
    return { data, live: true };
  } catch (error) {
    console.warn(`[f1-api] ${path}: usando datos locales de respaldo`, error);
    return { data: fallback as ApiEnvelope, live: false };
  }
}

/* ------------------------------------------------------------------ */
/* Mappers                                                             */
/* ------------------------------------------------------------------ */

const SESSION_DEFS: Array<{
  field: ApiSessionField;
  key: SessionKey;
  label: string;
  short: string;
  minutes: number;
}> = [
  { field: 'FirstPractice', key: 'fp1', label: 'Libres 1', short: 'L1', minutes: 60 },
  { field: 'SecondPractice', key: 'fp2', label: 'Libres 2', short: 'L2', minutes: 60 },
  { field: 'ThirdPractice', key: 'fp3', label: 'Libres 3', short: 'L3', minutes: 60 },
  { field: 'SprintQualifying', key: 'sprintQuali', label: 'Clasif. sprint', short: 'CS', minutes: 45 },
  { field: 'Sprint', key: 'sprint', label: 'Sprint', short: 'SPR', minutes: 60 },
  { field: 'Qualifying', key: 'quali', label: 'Clasificación', short: 'Q', minutes: 60 },
];

function toIso({ date, time }: ApiDateTime): string {
  return `${date}T${time ?? '12:00:00Z'}`;
}

function mapRace(race: ApiRace): Race {
  const start = toIso({ date: race.date, time: race.time });
  const sessions: Session[] = SESSION_DEFS.flatMap((def) => {
    const value = race[def.field];
    if (!value) return [];
    return [{ key: def.key, label: def.label, short: def.short, start: toIso(value), minutes: def.minutes }];
  });
  sessions.push({ key: 'race', label: 'Carrera', short: 'GP', start, minutes: 120 });
  sessions.sort((a, b) => Date.parse(a.start) - Date.parse(b.start));

  return {
    round: Number(race.round),
    name: race.raceName,
    circuitId: race.Circuit.circuitId,
    circuitName: race.Circuit.circuitName,
    locality: race.Circuit.Location.locality,
    country: race.Circuit.Location.country,
    start,
    hasSprint: Boolean(race.Sprint),
    sessions,
  };
}

function mapResult(result: ApiResult): RaceResult {
  return {
    position: Number(result.position),
    positionText: result.positionText,
    number: result.number,
    code: result.Driver.code ?? result.Driver.familyName.slice(0, 3).toUpperCase(),
    givenName: result.Driver.givenName,
    familyName: result.Driver.familyName,
    teamId: result.Constructor.constructorId,
    teamName: result.Constructor.name,
    grid: Number(result.grid),
    laps: Number(result.laps),
    status: result.status,
    time: result.Time?.time ?? null,
    points: Number(result.points),
    fastestLapRank: result.FastestLap?.rank ? Number(result.FastestLap.rank) : null,
    fastestLapTime: result.FastestLap?.Time?.time ?? null,
  };
}

/* ------------------------------------------------------------------ */
/* Public API                                                          */
/* ------------------------------------------------------------------ */

export async function getSeasonData(): Promise<SeasonData> {
  const [schedule, driverStandings, constructorStandings, lastResults, winners] = await Promise.all([
    fetchWithFallback('current.json?limit=100', scheduleFallback),
    fetchWithFallback('current/driverStandings.json?limit=100', driverStandingsFallback),
    fetchWithFallback('current/constructorStandings.json?limit=100', constructorStandingsFallback),
    fetchWithFallback('current/last/results.json?limit=100', lastResultsFallback),
    fetchWithFallback('current/results/1.json?limit=100', winnersFallback),
  ]);

  const races = (schedule.data.MRData.RaceTable?.Races ?? []).map(mapRace);

  const driverList = driverStandings.data.MRData.StandingsTable?.StandingsLists[0];
  const drivers: DriverStanding[] = (driverList?.DriverStandings ?? []).map((row, index) => {
    const team = row.Constructors[row.Constructors.length - 1];
    return {
      position: Number(row.position ?? index + 1),
      points: Number(row.points),
      wins: Number(row.wins),
      driverId: row.Driver.driverId,
      code: row.Driver.code ?? row.Driver.familyName.slice(0, 3).toUpperCase(),
      number: row.Driver.permanentNumber ?? '',
      givenName: row.Driver.givenName,
      familyName: row.Driver.familyName,
      nationality: row.Driver.nationality,
      teamId: team?.constructorId ?? 'unknown',
      teamName: team?.name ?? '—',
    };
  });

  const constructorList = constructorStandings.data.MRData.StandingsTable?.StandingsLists[0];
  const constructors: ConstructorStanding[] = (constructorList?.ConstructorStandings ?? []).map((row, index) => ({
    position: Number(row.position ?? index + 1),
    points: Number(row.points),
    wins: Number(row.wins),
    teamId: row.Constructor.constructorId,
    name: row.Constructor.name,
  }));

  const lastApiRace = lastResults.data.MRData.RaceTable?.Races[0];
  const lastRace: RaceWithResults | null = lastApiRace
    ? {
        round: Number(lastApiRace.round),
        name: lastApiRace.raceName,
        circuitId: lastApiRace.Circuit.circuitId,
        circuitName: lastApiRace.Circuit.circuitName,
        locality: lastApiRace.Circuit.Location.locality,
        country: lastApiRace.Circuit.Location.country,
        start: toIso({ date: lastApiRace.date, time: lastApiRace.time }),
        results: (lastApiRace.Results ?? []).map(mapResult),
      }
    : null;

  const winnerList: Winner[] = (winners.data.MRData.RaceTable?.Races ?? []).flatMap((race) => {
    const first = race.Results?.[0];
    if (!first) return [];
    return [
      {
        round: Number(race.round),
        code: first.Driver.code ?? first.Driver.familyName.slice(0, 3).toUpperCase(),
        familyName: first.Driver.familyName,
        teamId: first.Constructor.constructorId,
        grid: Number(first.grid),
      },
    ];
  });

  return {
    season: schedule.data.MRData.RaceTable?.season ?? String(new Date().getFullYear()),
    standingsRound: Number(driverList?.round ?? lastRace?.round ?? 0),
    races,
    drivers,
    constructors,
    lastRace,
    winners: winnerList,
    live: [schedule, driverStandings, constructorStandings, lastResults, winners].every((r) => r.live),
    fetchedAt: new Date().toISOString(),
  };
}
