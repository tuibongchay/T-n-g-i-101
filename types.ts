
export enum GameState {
  START = 'START',
  PLAYING = 'PLAYING',
  LOADING = 'LOADING',
  WIN = 'WIN',
  LOSE = 'LOSE',
}

export type GameOutcome = 'win' | 'lose' | 'ongoing';

export interface StorySegment {
  story: string;
  choices: string[];
  outcome: GameOutcome;
}

export interface StoryHistoryItem {
  story: string;
  choice: string;
}
