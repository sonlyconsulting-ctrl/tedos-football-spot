
export interface Game {
  season: number;
  week: number;
  gameId: string;
  home: string;
  away: string;
  kickoff: string;
  status: 'UPCOMING' | 'IN_PROGRESS' | 'FINAL';
  winner?: string;
}

export interface User {
  id: string;
  name: string;
  tzPref: 'ET' | 'LOCAL';
  coins: number;
  avatar: string | null;
  submittedWeeks: { [key: string]: boolean };
}

export interface Pick {
  [gameId: string]: string; // team name
}

export interface PickSet {
  [key: string]: Pick; // key is like "NFL:2025:W1"
}

export interface FeedbackEntry {
  rating: string;
  notes: string;
  ts: number;
  user: { id: string, name: string };
}

export interface DB {
  users: { [id: string]: User };
  picks: { [userId: string]: PickSet };
  settings: {
    podcastLink: string;
    rulesPdf: string;
    coinsPdf: string;
    investorPdf: string;
  };
  feedback: FeedbackEntry[];
  activeUserId: string | null;
}
