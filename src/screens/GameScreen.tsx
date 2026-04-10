import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Dimensions,
  Alert,
} from 'react-native';
import { Operation, Difficulty, Question, GameScore } from '../types';
import {
  COLORS,
  GAME_DURATION_SECONDS,
  OPERATION_LABELS,
  OPERATION_SYMBOLS,
  DIFFICULTY_LABELS,
  ENCOURAGING_MESSAGES,
  OPERATION_COLORS,
} from '../constants';
import { generateQuestion } from '../utils/questionGenerator';
import { saveBestScore, loadBestScores, getBestScoreKey } from '../utils/storage';
import Timer from '../components/Timer';
import NumberPad from '../components/NumberPad';
import FeedbackAnimation from '../components/FeedbackAnimation';

const { width } = Dimensions.get('window');
const isTablet = width >= 768;

interface GameScreenProps {
  playerName: string;
  operation: Operation;
  difficulty: Difficulty;
  onGameOver: (score: GameScore, isNewBest: boolean, previousBest: number) => void;
  onBack: () => void;
}

type GamePhase = 'countdown' | 'playing' | 'over';

const GameScreen: React.FC<GameScreenProps> = ({
  playerName,
  operation,
  difficulty,
  onGameOver,
  onBack,
}) => {
  const [phase, setPhase] = useState<GamePhase>('countdown');
  const [countdownValue, setCountdownValue] = useState(3);
  const [currentQuestion, setCurrentQuestion] = useState<Question | null>(null);
  const [inputValue, setInputValue] = useState('');
  const [correctAnswers, setCorrectAnswers] = useState(0);
  const [totalAttempted, setTotalAttempted] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [previousBest, setPreviousBest] = useState(0);
  const [feedback, setFeedback] = useState({ visible: false, isCorrect: true, message: '' });
  const [answerShake, setAnswerShake] = useState(false);

  const shakeAnim = useRef(new Animated.Value(0)).current;
  const questionScaleAnim = useRef(new Animated.Value(1)).current;
  const correctCountAnim = useRef(new Animated.Value(1)).current;
  const countdownScaleAnim = useRef(new Animated.Value(1)).current;
  const opColor = OPERATION_COLORS[operation];

  // Refs to always have latest values for timer callback (avoids stale closure)
  const correctAnswersRef = useRef(0);
  const totalAttemptedRef = useRef(0);

  // Load previous best score
  useEffect(() => {
    loadBestScores().then((scores) => {
      const key = getBestScoreKey(operation, difficulty);
      const best = scores[key];
      if (best) setPreviousBest(best.correctAnswers);
    });
    startCountdown();
  }, []);

  const startCountdown = () => {
    let count = 3;
    setCountdownValue(count);
    setPhase('countdown');

    const tick = () => {
      Animated.sequence([
        Animated.spring(countdownScaleAnim, {
          toValue: 1.5,
          useNativeDriver: true,
          tension: 200,
          friction: 5,
        }),
        Animated.timing(countdownScaleAnim, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start();

      count--;
      if (count <= 0) {
        setTimeout(() => {
          setPhase('playing');
          nextQuestion();
        }, 800);
      } else {
        setCountdownValue(count);
        setTimeout(tick, 1000);
      }
    };

    setTimeout(tick, 1000);
  };

  const nextQuestion = useCallback(() => {
    const q = generateQuestion(operation, difficulty);
    setCurrentQuestion(q);
    setInputValue('');

    // Animate question in
    questionScaleAnim.setValue(0.8);
    Animated.spring(questionScaleAnim, {
      toValue: 1,
      useNativeDriver: true,
      tension: 150,
      friction: 7,
    }).start();
  }, [operation, difficulty]);

  const handleNumberPress = (value: string) => {
    if (phase !== 'playing') return;
    // Max 5 digits
    if (inputValue.length < 5) {
      setInputValue((prev) => prev + value);
    }
  };

  const handleDelete = () => {
    if (phase !== 'playing') return;
    setInputValue((prev) => prev.slice(0, -1));
  };

  const handleSubmit = useCallback(() => {
    if (phase !== 'playing' || !currentQuestion || inputValue === '') return;

    const userAnswer = parseInt(inputValue, 10);
    const isCorrect = userAnswer === currentQuestion.answer;

    const newTotal = totalAttemptedRef.current + 1;
    totalAttemptedRef.current = newTotal;
    setTotalAttempted(newTotal);

    if (isCorrect) {
      const newCorrect = correctAnswersRef.current + 1;
      correctAnswersRef.current = newCorrect;
      setCorrectAnswers(newCorrect);
      const newStreak = streak + 1;
      setStreak(newStreak);
      if (newStreak > bestStreak) setBestStreak(newStreak);

      // Pick encouraging message for streaks
      const msgIndex = Math.floor(Math.random() * ENCOURAGING_MESSAGES.length);
      const msg = newStreak >= 3
        ? `${newStreak}🔥 ${ENCOURAGING_MESSAGES[msgIndex]}`
        : ENCOURAGING_MESSAGES[msgIndex];

      setFeedback({ visible: true, isCorrect: true, message: msg });
      setTimeout(() => setFeedback((f) => ({ ...f, visible: false })), 700);

      // Animate score counter
      Animated.sequence([
        Animated.spring(correctCountAnim, { toValue: 1.3, useNativeDriver: true, tension: 300 }),
        Animated.timing(correctCountAnim, { toValue: 1, duration: 200, useNativeDriver: true }),
      ]).start();

      nextQuestion();
    } else {
      setStreak(0);
      setFeedback({ visible: true, isCorrect: false, message: '❌ Try again!' });
      setTimeout(() => setFeedback((f) => ({ ...f, visible: false })), 700);

      // Shake animation
      Animated.sequence([
        Animated.timing(shakeAnim, { toValue: 12, duration: 60, useNativeDriver: true }),
        Animated.timing(shakeAnim, { toValue: -12, duration: 60, useNativeDriver: true }),
        Animated.timing(shakeAnim, { toValue: 8, duration: 60, useNativeDriver: true }),
        Animated.timing(shakeAnim, { toValue: -8, duration: 60, useNativeDriver: true }),
        Animated.timing(shakeAnim, { toValue: 0, duration: 60, useNativeDriver: true }),
      ]).start();

      setInputValue('');
    }
  }, [phase, currentQuestion, inputValue, streak, bestStreak, nextQuestion]);

  const handleTimeUp = useCallback(async () => {
    setPhase('over');
    const score: GameScore = {
      operation,
      difficulty,
      correctAnswers: correctAnswersRef.current,
      totalAttempted: totalAttemptedRef.current,
      date: new Date().toISOString(),
      playerName,
    };
    const isNewBest = await saveBestScore(score);
    onGameOver(score, isNewBest, previousBest);
  }, [operation, difficulty, playerName, previousBest]);

  const accuracy =
    totalAttempted > 0 ? Math.round((correctAnswers / totalAttempted) * 100) : 100;

  // Countdown screen
  if (phase === 'countdown') {
    return (
      <View style={styles.countdownContainer}>
        <Text style={styles.countdownLabel}>Get Ready!</Text>
        <Text style={styles.countdownOp}>
          {OPERATION_SYMBOLS[operation]} {OPERATION_LABELS[operation]}
        </Text>
        <Text style={styles.countdownDiff}>{DIFFICULTY_LABELS[difficulty]}</Text>
        <Animated.Text
          style={[styles.countdownNumber, { transform: [{ scale: countdownScaleAnim }], color: opColor }]}
        >
          {countdownValue}
        </Animated.Text>
        <Text style={styles.countdownSub}>seconds...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Header Stats */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => {
          Alert.alert(
            'Quit Game?',
            'Your score won\'t be saved.',
            [
              { text: 'Continue', style: 'cancel' },
              { text: 'Quit', onPress: onBack, style: 'destructive' },
            ]
          );
        }}>
          <Text style={styles.quitText}>✕ Quit</Text>
        </TouchableOpacity>

        <View style={styles.opBadge}>
          <Text style={[styles.opBadgeText, { color: opColor }]}>
            {OPERATION_SYMBOLS[operation]} {DIFFICULTY_LABELS[difficulty]}
          </Text>
        </View>

        <View style={styles.streakBadge}>
          {streak >= 3 ? (
            <Text style={styles.streakText}>🔥 {streak}</Text>
          ) : (
            <Text style={styles.streakEmpty}>🔥 {streak}</Text>
          )}
        </View>
      </View>

      {/* Timer */}
      <View style={styles.timerSection}>
        <Timer
          totalSeconds={GAME_DURATION_SECONDS}
          onTimeUp={handleTimeUp}
          isRunning={phase === 'playing'}
        />
      </View>

      {/* Score Display */}
      <View style={styles.scoreRow}>
        <View style={styles.scoreItem}>
          <Animated.Text
            style={[styles.scoreValue, { color: COLORS.success, transform: [{ scale: correctCountAnim }] }]}
          >
            {correctAnswers}
          </Animated.Text>
          <Text style={styles.scoreLabel}>Correct</Text>
        </View>
        <View style={styles.scoreItem}>
          <Text style={[styles.scoreValue, { color: COLORS.accent }]}>{accuracy}%</Text>
          <Text style={styles.scoreLabel}>Accuracy</Text>
        </View>
        {previousBest > 0 && (
          <View style={styles.scoreItem}>
            <Text style={[styles.scoreValue, { color: COLORS.gold }]}>{previousBest}</Text>
            <Text style={styles.scoreLabel}>Best</Text>
          </View>
        )}
      </View>

      {/* Question Area */}
      {currentQuestion && (
        <Animated.View
          style={[styles.questionCard, { transform: [{ scale: questionScaleAnim }], borderColor: opColor }]}
        >
          <View style={styles.questionRow}>
            <Text style={styles.questionNum}>{currentQuestion.num1}</Text>
            <Text style={[styles.questionSymbol, { color: opColor }]}>
              {currentQuestion.displaySymbol}
            </Text>
            <Text style={styles.questionNum}>{currentQuestion.num2}</Text>
            <Text style={styles.questionEquals}>=</Text>
            <Animated.View
              style={[
                styles.answerBox,
                { transform: [{ translateX: shakeAnim }] },
                inputValue ? styles.answerBoxActive : null,
              ]}
            >
              <Text style={styles.answerText}>
                {inputValue || '?'}
              </Text>
            </Animated.View>
          </View>
        </Animated.View>
      )}

      {/* Feedback overlay */}
      <FeedbackAnimation
        visible={feedback.visible}
        isCorrect={feedback.isCorrect}
        message={feedback.message}
      />

      {/* Number Pad */}
      <View style={styles.padContainer}>
        <NumberPad
          onPress={handleNumberPress}
          onDelete={handleDelete}
          onSubmit={handleSubmit}
          disabled={phase !== 'playing'}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: isTablet ? 40 : 16,
  },
  countdownContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  countdownLabel: {
    color: COLORS.textSecondary,
    fontSize: isTablet ? 24 : 20,
    fontWeight: '600',
  },
  countdownOp: {
    color: COLORS.text,
    fontSize: isTablet ? 32 : 26,
    fontWeight: '800',
    marginTop: 8,
  },
  countdownDiff: {
    color: COLORS.textSecondary,
    fontSize: 16,
  },
  countdownNumber: {
    fontSize: isTablet ? 120 : 100,
    fontWeight: '900',
    lineHeight: isTablet ? 140 : 120,
    marginTop: 20,
  },
  countdownSub: {
    color: COLORS.textMuted,
    fontSize: 16,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 16,
    paddingBottom: 8,
  },
  quitText: {
    color: COLORS.error,
    fontSize: isTablet ? 16 : 14,
    fontWeight: '600',
  },
  opBadge: {
    backgroundColor: COLORS.cardBg,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  opBadgeText: {
    fontSize: 14,
    fontWeight: '700',
  },
  streakBadge: {
    minWidth: 50,
    alignItems: 'flex-end',
  },
  streakText: {
    color: '#FF9F43',
    fontSize: isTablet ? 20 : 17,
    fontWeight: '800',
  },
  streakEmpty: {
    color: COLORS.textMuted,
    fontSize: isTablet ? 20 : 17,
    fontWeight: '600',
  },
  timerSection: {
    paddingVertical: 8,
  },
  scoreRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 30,
    paddingVertical: 10,
  },
  scoreItem: {
    alignItems: 'center',
  },
  scoreValue: {
    fontSize: isTablet ? 36 : 28,
    fontWeight: '900',
    lineHeight: isTablet ? 42 : 34,
  },
  scoreLabel: {
    color: COLORS.textMuted,
    fontSize: 11,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginTop: 2,
  },
  questionCard: {
    backgroundColor: COLORS.cardBg,
    borderRadius: 20,
    paddingVertical: isTablet ? 32 : 24,
    paddingHorizontal: 20,
    marginVertical: 12,
    borderWidth: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
    alignItems: 'center',
  },
  questionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: isTablet ? 20 : 12,
    flexWrap: 'wrap',
  },
  questionNum: {
    color: COLORS.text,
    fontSize: isTablet ? 60 : 48,
    fontWeight: '800',
  },
  questionSymbol: {
    fontSize: isTablet ? 52 : 42,
    fontWeight: '800',
  },
  questionEquals: {
    color: COLORS.textSecondary,
    fontSize: isTablet ? 52 : 42,
    fontWeight: '300',
  },
  answerBox: {
    backgroundColor: COLORS.surfaceLight,
    borderRadius: 12,
    minWidth: isTablet ? 90 : 72,
    height: isTablet ? 80 : 64,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 12,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  answerBoxActive: {
    borderColor: COLORS.primary,
    backgroundColor: `${COLORS.primary}20`,
  },
  answerText: {
    color: COLORS.text,
    fontSize: isTablet ? 48 : 38,
    fontWeight: '800',
  },
  padContainer: {
    flex: 1,
    justifyContent: 'center',
    paddingBottom: 16,
  },
});

export default GameScreen;
