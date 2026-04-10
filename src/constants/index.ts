import { Operation, Difficulty } from '../types';

export const GAME_DURATION_SECONDS = 60;

export const OPERATION_LABELS: Record<Operation, string> = {
  addition: 'Addition',
  subtraction: 'Subtraction',
  multiplication: 'Multiplication',
  division: 'Division',
};

export const OPERATION_SYMBOLS: Record<Operation, string> = {
  addition: '+',
  subtraction: '−',
  multiplication: '×',
  division: '÷',
};

export const OPERATION_EMOJIS: Record<Operation, string> = {
  addition: '➕',
  subtraction: '➖',
  multiplication: '✖️',
  division: '➗',
};

export const DIFFICULTY_LABELS: Record<Difficulty, string> = {
  easy: 'Easy',
  medium: 'Medium',
  hard: 'Hard',
  expert: 'Expert',
};

export const DIFFICULTY_DESCRIPTIONS: Record<Difficulty, string> = {
  easy: '1-digit numbers',
  medium: '2-digit (no carry)',
  hard: '2-digit with carry',
  expert: '3-digit numbers',
};

export const DIFFICULTY_EMOJIS: Record<Difficulty, string> = {
  easy: '⭐',
  medium: '⭐⭐',
  hard: '⭐⭐⭐',
  expert: '⭐⭐⭐⭐',
};

export const COLORS = {
  primary: '#6C63FF',
  primaryDark: '#5A52CC',
  secondary: '#FF6584',
  accent: '#FFD93D',
  success: '#6BCB77',
  successDark: '#4DA85A',
  error: '#FF6B6B',
  errorDark: '#CC5555',
  background: '#1A1B2E',
  surface: '#16213E',
  surfaceLight: '#0F3460',
  cardBg: '#1E2A4A',
  text: '#FFFFFF',
  textSecondary: '#A0AEC0',
  textMuted: '#718096',
  numberPadBg: '#2D3561',
  numberPadPress: '#4A5080',
  gold: '#FFD700',
  silver: '#C0C0C0',
  bronze: '#CD7F32',
};

export const OPERATION_COLORS: Record<Operation, string> = {
  addition: '#6BCB77',
  subtraction: '#FF6584',
  multiplication: '#6C63FF',
  division: '#FFD93D',
};

export const DIFFICULTY_COLORS: Record<Difficulty, string> = {
  easy: '#6BCB77',
  medium: '#FFD93D',
  hard: '#FF9F43',
  expert: '#FF6584',
};

export const ENCOURAGING_MESSAGES = [
  'Amazing! 🎉',
  'Brilliant! 🌟',
  'Superstar! ⭐',
  'Fantastic! 🚀',
  'Awesome! 🎊',
  'Wow! Great! 👏',
  'You Rock! 🤘',
  'Perfect! 💯',
  'Excellent! 🏆',
  'Incredible! 🦄',
];

export const SCORE_RATINGS = [
  { min: 0, max: 5, label: 'Keep Trying!', emoji: '💪', stars: 1 },
  { min: 6, max: 10, label: 'Good Job!', emoji: '👍', stars: 2 },
  { min: 11, max: 15, label: 'Great Work!', emoji: '🌟', stars: 3 },
  { min: 16, max: 20, label: 'Superstar!', emoji: '⭐', stars: 4 },
  { min: 21, max: Infinity, label: 'Math Genius!', emoji: '🏆', stars: 5 },
];
