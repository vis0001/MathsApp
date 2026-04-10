export type Operation = 'addition' | 'subtraction' | 'multiplication' | 'division';

export type Difficulty = 'easy' | 'medium' | 'hard' | 'expert';

export type Screen = 'home' | 'menu' | 'game' | 'results' | 'leaderboard';

export interface Question {
  num1: number;
  num2: number;
  operation: Operation;
  answer: number;
  displaySymbol: string;
}

export interface GameScore {
  operation: Operation;
  difficulty: Difficulty;
  correctAnswers: number;
  totalAttempted: number;
  date: string;
  playerName: string;
}

export interface BestScore {
  correctAnswers: number;
  totalAttempted: number;
  date: string;
  playerName: string;
}

export type BestScoresMap = Record<string, BestScore>;

export interface NavigationState {
  screen: Screen;
  playerName: string;
  selectedOperation: Operation | null;
  selectedDifficulty: Difficulty | null;
  lastScore: GameScore | null;
}
