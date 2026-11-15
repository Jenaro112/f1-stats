export type SessionKey = 'fp1' | 'fp2' | 'fp3' | 'sprintQuali' | 'sprint' | 'quali' | 'race';

export interface Session {
  key: SessionKey;
  label: string;
  short: string;
  /** ISO 8601, UTC */
  start: string;
  /** Approximate duration in minutes, used to mark a session as live/done */
  minutes: number;
}

export interface Race {
  round: number;
  name: string;
  circuitId: string;
  circuitName: string;
  locality: string;
  country: string;
  /** Race start, ISO 8601 UTC */
  start: string;
  hasSprint: boolean;
  sessions: Session[];
}

export interface DriverStanding {
  position: number;
  points: number;
  wins: number;
  driverId: string;
  code: string;
  number: string;
  givenName: string;
  familyName: string;
  nationality: string;
  teamId: string;
  teamName: string;
}

export interface ConstructorStanding {
  position: number;
  points: number;
  wins: number;
  teamId: string;
  name: string;
}

export interface RaceResult {
  position: number;
  positionText: string;
  number: string;
  code: string;
  givenName: string;
  familyName: string;
  teamId: string;
  teamName: string;
  grid: number;
  laps: number;
  status: string;
  time: string | null;
  points: number;
  fastestLapRank: number | null;
  fastestLapTime: string | null;
}

export interface RaceWithResults {
  round: number;
  name: string;
  circuitId: string;
  circuitName: string;
  locality: string;
  country: string;
  start: string;
  results: RaceResult[];
}

export interface Winner {
  round: number;
  code: string;
  familyName: string;
  teamId: string;
  grid: number;
}

export interface SeasonData {
  season: string;
  /** Last round included in the standings */
  standingsRound: number;
  races: Race[];
  drivers: DriverStanding[];
  constructors: ConstructorStanding[];
  lastRace: RaceWithResults | null;
  winners: Winner[];
  /** true when every source answered live; false when any fell back to the local snapshot */
  live: boolean;
  fetchedAt: string;
}
