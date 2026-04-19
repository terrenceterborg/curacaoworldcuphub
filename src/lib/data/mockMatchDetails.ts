export interface MatchEvent {
  id: string;
  minute: number;
  type: "goal" | "yellow" | "red" | "sub";
  team: string; // Team code, e.g., "CUW"
  player?: string;
  playerIn?: string;
  playerOut?: string;
  description?: string;
}

export interface MatchStats {
  possession: [number, number]; // [home, away]
  shots: [number, number];
  shotsOnTarget: [number, number];
  passes: [number, number];
  passAccuracy: [number, number];
  fouls: [number, number];
  corners: [number, number];
}

export interface DetailedMatch {
  fixtureId: string;
  events: MatchEvent[];
  stats: MatchStats;
  currentMinute: string; // e.g. "45+2'", "FT"
}

export const MOCK_MATCH_DETAILS: Record<string, DetailedMatch> = {
  "ge-1": {
    fixtureId: "ge-1",
    currentMinute: "68'",
    stats: {
      possession: [62, 38],
      shots: [14, 5],
      shotsOnTarget: [6, 3],
      passes: [540, 310],
      passAccuracy: [88, 76],
      fouls: [8, 12],
      corners: [7, 2],
    },
    events: [
      { id: "e1", minute: 12, type: "goal", team: "GER", player: "J. Musiala", description: "from outside the box" },
      { id: "e2", minute: 28, type: "yellow", team: "CUW", player: "V. Anita", description: "Tactical foul" },
      { id: "e3", minute: 41, type: "goal", team: "CUW", player: "J. Locadia", description: "Counter attack finish" },
      { id: "e4", minute: 55, type: "goal", team: "GER", player: "K. Havertz", description: "Header from corner" },
      { id: "e5", minute: 65, type: "sub", team: "CUW", playerIn: "T. Chong", playerOut: "K. Felida" },
    ]
  }
};
