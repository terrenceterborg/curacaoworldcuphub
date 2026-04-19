export interface Fixture {
  id: string;
  matchday: number;
  date: string; // ISO string
  homeTeam: Team;
  awayTeam: Team;
  venue: string;
  city: string;
  homeScore: number | null;
  awayScore: number | null;
  status: "SCHEDULED" | "LIVE" | "FINISHED";
  time: string; // "16:00 ET"
}

export interface Team {
  name: string;
  shortName: string;
  flag: string; // emoji fallback
  code: string;
  flagCode?: string; // alpha-2 code for flagcdn
}

export interface Standing {
  position: number;
  team: Team;
  played: number;
  won: number;
  drawn: number;
  lost: number;
  goalsFor: number;
  goalsAgainst: number;
  goalDifference: number;
  points: number;
}

export const TEAMS: Record<string, Team> = {
  CUW: { name: "Curaçao", shortName: "CUW", flag: "🇨🇼", code: "CUW", flagCode: "cw" },
  GER: { name: "Germany", shortName: "GER", flag: "🇩🇪", code: "GER", flagCode: "de" },
  ECU: { name: "Ecuador", shortName: "ECU", flag: "🇪🇨", code: "ECU", flagCode: "ec" },
  CIV: { name: "Côte d'Ivoire", shortName: "CIV", flag: "🇨🇮", code: "CIV", flagCode: "ci" },
};

export const GROUP_E_FIXTURES: Fixture[] = [
  {
    id: "ge-1",
    matchday: 1,
    date: "2026-06-14T20:00:00-05:00",
    homeTeam: TEAMS.GER,
    awayTeam: TEAMS.CUW,
    venue: "NRG Stadium",
    city: "Houston, TX",
    homeScore: null,
    awayScore: null,
    status: "SCHEDULED",
    time: "9:00 PM ET",
  },
  {
    id: "ge-2",
    matchday: 1,
    date: "2026-06-14T16:00:00-05:00",
    homeTeam: TEAMS.CIV,
    awayTeam: TEAMS.ECU,
    venue: "NRG Stadium",
    city: "Houston, TX",
    homeScore: null,
    awayScore: null,
    status: "SCHEDULED",
    time: "5:00 PM ET",
  },
  {
    id: "ge-3",
    matchday: 2,
    date: "2026-06-20T20:00:00-05:00",
    homeTeam: TEAMS.ECU,
    awayTeam: TEAMS.CUW,
    venue: "Arrowhead Stadium",
    city: "Kansas City, MO",
    homeScore: null,
    awayScore: null,
    status: "SCHEDULED",
    time: "9:00 PM ET",
  },
  {
    id: "ge-4",
    matchday: 2,
    date: "2026-06-20T16:00:00-05:00",
    homeTeam: TEAMS.GER,
    awayTeam: TEAMS.CIV,
    venue: "Levi's Stadium",
    city: "Santa Clara, CA",
    homeScore: null,
    awayScore: null,
    status: "SCHEDULED",
    time: "5:00 PM ET",
  },
  {
    id: "ge-5",
    matchday: 3,
    date: "2026-06-25T16:00:00-05:00",
    homeTeam: TEAMS.CUW,
    awayTeam: TEAMS.CIV,
    venue: "Lincoln Financial Field",
    city: "Philadelphia, PA",
    homeScore: null,
    awayScore: null,
    status: "SCHEDULED",
    time: "5:00 PM ET",
  },
  {
    id: "ge-6",
    matchday: 3,
    date: "2026-06-25T16:00:00-05:00",
    homeTeam: TEAMS.ECU,
    awayTeam: TEAMS.GER,
    venue: "MetLife Stadium",
    city: "East Rutherford, NJ",
    homeScore: null,
    awayScore: null,
    status: "SCHEDULED",
    time: "5:00 PM ET",
  },
];

export const GROUP_E_STANDINGS: Standing[] = [
  {
    position: 1,
    team: TEAMS.GER,
    played: 0,
    won: 0,
    drawn: 0,
    lost: 0,
    goalsFor: 0,
    goalsAgainst: 0,
    goalDifference: 0,
    points: 0,
  },
  {
    position: 2,
    team: TEAMS.CIV,
    played: 0,
    won: 0,
    drawn: 0,
    lost: 0,
    goalsFor: 0,
    goalsAgainst: 0,
    goalDifference: 0,
    points: 0,
  },
  {
    position: 3,
    team: TEAMS.ECU,
    played: 0,
    won: 0,
    drawn: 0,
    lost: 0,
    goalsFor: 0,
    goalsAgainst: 0,
    goalDifference: 0,
    points: 0,
  },
  {
    position: 4,
    team: TEAMS.CUW,
    played: 0,
    won: 0,
    drawn: 0,
    lost: 0,
    goalsFor: 0,
    goalsAgainst: 0,
    goalDifference: 0,
    points: 0,
  },
];
