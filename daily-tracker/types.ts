
export interface StudyRecord {
  date: string; // ISO format: YYYY-MM-DD
  totalSeconds: number;
  preScore?: number;
  mainsScore?: number;
}

export interface AppState {
  records: Record<string, StudyRecord>;
}
