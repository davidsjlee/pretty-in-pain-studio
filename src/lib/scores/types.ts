export type ScoreSubmission = {
  score: number;
  submittedAt: string;
};

export type ScoreSaveResult = {
  stored: boolean;
};

export interface ScoreStore {
  save(submission: ScoreSubmission): Promise<ScoreSaveResult>;
}
