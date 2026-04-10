import AsyncStorage from '@react-native-async-storage/async-storage';
import { BestScore, BestScoresMap, GameScore, Operation, Difficulty } from '../types';

const BEST_SCORES_KEY = 'mathsapp_best_scores_v2';
const PLAYER_NAME_KEY = 'mathsapp_player_name';
const SCORE_HISTORY_KEY = 'mathsapp_score_history_v2';

const MAX_HISTORY_ENTRIES = 100;

export function getBestScoreKey(operation: Operation, difficulty: Difficulty): string {
  return `${operation}_${difficulty}`;
}

export async function loadBestScores(): Promise<BestScoresMap> {
  try {
    const raw = await AsyncStorage.getItem(BEST_SCORES_KEY);
    if (raw) {
      return JSON.parse(raw) as BestScoresMap;
    }
  } catch (_e) {
    // ignore
  }
  return {};
}

export async function saveBestScore(score: GameScore): Promise<boolean> {
  const key = getBestScoreKey(score.operation, score.difficulty);
  try {
    const existing = await loadBestScores();
    const current = existing[key];
    const isNewBest =
      !current || score.correctAnswers > current.correctAnswers;

    if (isNewBest) {
      existing[key] = {
        correctAnswers: score.correctAnswers,
        totalAttempted: score.totalAttempted,
        date: score.date,
        playerName: score.playerName,
      };
      await AsyncStorage.setItem(BEST_SCORES_KEY, JSON.stringify(existing));
    }

    // Always save to history
    await addToHistory(score);

    return isNewBest;
  } catch (_e) {
    return false;
  }
}

async function addToHistory(score: GameScore): Promise<void> {
  try {
    const raw = await AsyncStorage.getItem(SCORE_HISTORY_KEY);
    const history: GameScore[] = raw ? JSON.parse(raw) : [];
    history.unshift(score); // newest first
    const trimmed = history.slice(0, MAX_HISTORY_ENTRIES);
    await AsyncStorage.setItem(SCORE_HISTORY_KEY, JSON.stringify(trimmed));
  } catch (_e) {
    // ignore
  }
}

export async function loadScoreHistory(): Promise<GameScore[]> {
  try {
    const raw = await AsyncStorage.getItem(SCORE_HISTORY_KEY);
    if (raw) {
      return JSON.parse(raw) as GameScore[];
    }
  } catch (_e) {
    // ignore
  }
  return [];
}

export async function loadPlayerName(): Promise<string> {
  try {
    const name = await AsyncStorage.getItem(PLAYER_NAME_KEY);
    return name || '';
  } catch (_e) {
    return '';
  }
}

export async function savePlayerName(name: string): Promise<void> {
  try {
    await AsyncStorage.setItem(PLAYER_NAME_KEY, name);
  } catch (_e) {
    // ignore
  }
}

export async function clearAllData(): Promise<void> {
  try {
    await AsyncStorage.removeItem(BEST_SCORES_KEY);
    await AsyncStorage.removeItem(PLAYER_NAME_KEY);
    await AsyncStorage.removeItem(SCORE_HISTORY_KEY);
  } catch (_e) {
    // ignore
  }
}
