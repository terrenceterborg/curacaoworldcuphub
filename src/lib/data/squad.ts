export interface Player {
  id: number;
  name: string;
  number: number;
  position: "GK" | "DEF" | "MID" | "FWD";
  club: string;
  clubLeague: string;
  caps: number;
  goals: number;
  isCaptain?: boolean;
  birthYear: number;
}

export const SQUAD: Player[] = [
  // Goalkeepers
  { id: 1, name: "Eloy Room", number: 1, position: "GK", club: "Columbus Crew", clubLeague: "MLS", caps: 52, goals: 0, birthYear: 1989 },
  { id: 2, name: "Tyrick Bodak", number: 12, position: "GK", club: "Omonia Nicosia", clubLeague: "Cyprus 1st Div", caps: 8, goals: 0, birthYear: 1997 },
  { id: 3, name: "Trevor Doornbusch", number: 22, position: "GK", club: "Excelsior", clubLeague: "Eredivisie", caps: 3, goals: 0, birthYear: 2001 },

  // Defenders
  { id: 4, name: "Shurandy Sambo", number: 2, position: "DEF", club: "NEC Nijmegen", clubLeague: "Eredivisie", caps: 18, goals: 1, birthYear: 2001 },
  { id: 5, name: "Jurien Gaari", number: 3, position: "DEF", club: "Sparta Rotterdam", clubLeague: "Eredivisie", caps: 24, goals: 2, birthYear: 1998 },
  { id: 6, name: "Armando Obispo", number: 4, position: "DEF", club: "PSV Eindhoven", clubLeague: "Eredivisie", caps: 29, goals: 1, birthYear: 2000 },
  { id: 7, name: "Joshua Brenet", number: 5, position: "DEF", club: "FC Twente", clubLeague: "Eredivisie", caps: 31, goals: 0, birthYear: 1994 },
  { id: 8, name: "Riechedly Bazoer", number: 6, position: "DEF", club: "Vitesse", clubLeague: "Eredivisie", caps: 22, goals: 3, birthYear: 1996 },
  { id: 9, name: "Sherel Floranus", number: 23, position: "DEF", club: "HNK Rijeka", clubLeague: "HNL", caps: 16, goals: 0, birthYear: 1997 },
  { id: 10, name: "Deveron Fonville", number: 14, position: "DEF", club: "Almere City", clubLeague: "Eredivisie", caps: 12, goals: 1, birthYear: 1999 },
  { id: 11, name: "Ar'jany Martha", number: 15, position: "DEF", club: "AZ Alkmaar", clubLeague: "Eredivisie", caps: 9, goals: 0, birthYear: 2002 },
  { id: 12, name: "Roshon van Eijma", number: 16, position: "DEF", club: "Beerschot", clubLeague: "Pro League", caps: 7, goals: 0, birthYear: 2000 },
  { id: 13, name: "Cuco Martina", number: 17, position: "DEF", club: "Retired / Free Agent", clubLeague: "", caps: 61, goals: 2, birthYear: 1989 },

  // Midfielders
  { id: 14, name: "Leandro Bacuna", number: 8, position: "MID", club: "Middlesbrough", clubLeague: "Championship", caps: 58, goals: 10, isCaptain: true, birthYear: 1991 },
  { id: 15, name: "Juninho Bacuna", number: 10, position: "MID", club: "Birmingham City", clubLeague: "Championship", caps: 44, goals: 8, birthYear: 1997 },
  { id: 16, name: "Tahith Chong", number: 7, position: "MID", club: "Luton Town", clubLeague: "Championship", caps: 26, goals: 7, birthYear: 1999 },
  { id: 17, name: "Livano Comenencia", number: 18, position: "MID", club: "FC Groningen", clubLeague: "Eredivisie", caps: 19, goals: 2, birthYear: 2000 },
  { id: 18, name: "Godfried Roemeratoe", number: 20, position: "MID", club: "NEC Nijmegen", clubLeague: "Eredivisie", caps: 13, goals: 1, birthYear: 1999 },
  { id: 19, name: "Kevin Felida", number: 21, position: "MID", club: "Almere City", clubLeague: "Eredivisie", caps: 10, goals: 2, birthYear: 2001 },
  { id: 20, name: "Jordi Paulina", number: 19, position: "MID", club: "FC Dordrecht", clubLeague: "Eerste Divisie", caps: 6, goals: 1, birthYear: 2002 },

  // Forwards
  { id: 21, name: "Juergen Locadia", number: 9, position: "FWD", club: "Genk", clubLeague: "Pro League", caps: 37, goals: 14, birthYear: 1993 },
  { id: 22, name: "Kenji Gorré", number: 11, position: "FWD", club: "Swansea City", clubLeague: "Championship", caps: 30, goals: 9, birthYear: 1994 },
  { id: 23, name: "Gervane Kastaneer", number: 13, position: "FWD", club: "FC Utrecht", clubLeague: "Eredivisie", caps: 35, goals: 11, birthYear: 1996 },
  { id: 24, name: "Rangelo Janga", number: 24, position: "FWD", club: "Aris Thessaloniki", clubLeague: "Super League", caps: 27, goals: 7, birthYear: 1992 },
  { id: 25, name: "Sontje Hansen", number: 25, position: "FWD", club: "NEC Nijmegen", clubLeague: "Eredivisie", caps: 14, goals: 4, birthYear: 2002 },
  { id: 26, name: "Brandley Kuwas", number: 26, position: "FWD", club: "Sparta Rotterdam", clubLeague: "Eredivisie", caps: 41, goals: 8, birthYear: 1993 },
];

export const COACH = {
  name: "Fred Rutten",
  nationality: "Dutch 🇳🇱",
  since: "February 2026",
  previousClubs: ["PSV (asst)", "Schalke 04", "FC Twente", "Feyenoord (asst)"],
};
