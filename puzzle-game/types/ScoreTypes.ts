export interface Score {
  id: number;
  userId: number;
  value: number;
  mode: string;
  createdAt: string;
}

export interface ScoreResponse {
  message: string;
  score: Score;
}
