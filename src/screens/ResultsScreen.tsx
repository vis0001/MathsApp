import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  ScrollView,
  Dimensions,
} from 'react-native';
import { GameScore } from '../types';
import {
  COLORS,
  OPERATION_LABELS,
  DIFFICULTY_LABELS,
  SCORE_RATINGS,
  OPERATION_COLORS,
} from '../constants';
import StarRating from '../components/StarRating';

const { width } = Dimensions.get('window');
const isTablet = width >= 768;

interface ResultsScreenProps {
  score: GameScore;
  isNewBest: boolean;
  previousBest: number;
  onPlayAgain: () => void;
  onMenu: () => void;
  onHome: () => void;
}

const ResultsScreen: React.FC<ResultsScreenProps> = ({
  score,
  isNewBest,
  previousBest,
  onPlayAgain,
  onMenu,
  onHome,
}) => {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.7)).current;
  const newBestAnim = useRef(new Animated.Value(0)).current;
  const bounceAnim = useRef(new Animated.Value(0)).current;

  const accuracy =
    score.totalAttempted > 0
      ? Math.round((score.correctAnswers / score.totalAttempted) * 100)
      : 0;

  const rating = SCORE_RATINGS.find(
    (r) => score.correctAnswers >= r.min && score.correctAnswers <= r.max
  ) || SCORE_RATINGS[0];

  const opColor = OPERATION_COLORS[score.operation];

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 600, useNativeDriver: true }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        useNativeDriver: true,
        tension: 80,
        friction: 6,
      }),
    ]).start();

    if (isNewBest) {
      setTimeout(() => {
        Animated.loop(
          Animated.sequence([
            Animated.timing(newBestAnim, { toValue: 1, duration: 600, useNativeDriver: true }),
            Animated.timing(newBestAnim, { toValue: 0, duration: 600, useNativeDriver: true }),
          ])
        ).start();

        // Bounce animation for trophy
        const bounce = () => {
          Animated.sequence([
            Animated.timing(bounceAnim, { toValue: -20, duration: 400, useNativeDriver: true }),
            Animated.timing(bounceAnim, { toValue: 0, duration: 400, useNativeDriver: true }),
          ]).start(() => setTimeout(bounce, 1500));
        };
        bounce();
      }, 600);
    }
  }, []);

  const improvement = isNewBest && previousBest > 0 ? score.correctAnswers - previousBest : 0;

  return (
    <Animated.View style={[styles.container, { opacity: fadeAnim }]}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Result Header */}
        <Animated.View style={[styles.resultHeader, { transform: [{ scale: scaleAnim }] }]}>
          {isNewBest && (
            <Animated.View
              style={[
                styles.newBestBanner,
                {
                  opacity: newBestAnim.interpolate({ inputRange: [0, 1], outputRange: [0.7, 1] }),
                },
              ]}
            >
              <Text style={styles.newBestText}>🎉 NEW PERSONAL BEST! 🎉</Text>
            </Animated.View>
          )}

          <Animated.Text
            style={[styles.trophyEmoji, { transform: [{ translateY: isNewBest ? bounceAnim : new Animated.Value(0) }] }]}
          >
            {rating.emoji}
          </Animated.Text>
          <Text style={styles.ratingText}>{rating.label}</Text>

          <StarRating stars={rating.stars} size={isTablet ? 44 : 36} />
        </Animated.View>

        {/* Score Card */}
        <View style={[styles.scoreCard, { borderColor: opColor }]}>
          <View style={styles.mainScore}>
            <Text style={[styles.mainScoreValue, { color: opColor }]}>
              {score.correctAnswers}
            </Text>
            <Text style={styles.mainScoreLabel}>correct in 60 seconds</Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{score.totalAttempted}</Text>
              <Text style={styles.statLabel}>Attempted</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={[styles.statValue, { color: accuracy >= 80 ? COLORS.success : accuracy >= 60 ? COLORS.accent : COLORS.error }]}>
                {accuracy}%
              </Text>
              <Text style={styles.statLabel}>Accuracy</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>
                {score.totalAttempted - score.correctAnswers}
              </Text>
              <Text style={styles.statLabel}>Wrong</Text>
            </View>
          </View>
        </View>

        {/* Personal Best Comparison */}
        <View style={styles.bestCard}>
          <Text style={styles.bestCardTitle}>📊 Personal Best</Text>
          <View style={styles.bestRow}>
            <View style={styles.bestItem}>
              <Text style={styles.bestOperation}>
                {OPERATION_LABELS[score.operation]} · {DIFFICULTY_LABELS[score.difficulty]}
              </Text>
              <View style={styles.bestScores}>
                <View style={styles.scoreComparison}>
                  <Text style={styles.scoreBefore}>
                    {previousBest > 0 ? previousBest : '—'}
                  </Text>
                  <Text style={styles.scoreArrow}>→</Text>
                  <Text style={[
                    styles.scoreAfter,
                    { color: isNewBest ? COLORS.gold : COLORS.text }
                  ]}>
                    {score.correctAnswers}
                  </Text>
                </View>
                {isNewBest && improvement > 0 && (
                  <Text style={styles.improvement}>
                    +{improvement} improvement! 🚀
                  </Text>
                )}
                {isNewBest && previousBest === 0 && (
                  <Text style={styles.firstRecord}>First record set! 🌟</Text>
                )}
                {!isNewBest && previousBest > 0 && (
                  <Text style={styles.toBest}>
                    {previousBest - score.correctAnswers} away from best
                  </Text>
                )}
              </View>
            </View>
          </View>
        </View>

        {/* Action Buttons */}
        <View style={styles.actions}>
          <TouchableOpacity
            style={[styles.primaryButton, { backgroundColor: opColor }]}
            onPress={onPlayAgain}
            activeOpacity={0.8}
          >
            <Text style={styles.primaryButtonText}>🔄 Play Again</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.secondaryButton}
            onPress={onMenu}
            activeOpacity={0.8}
          >
            <Text style={styles.secondaryButtonText}>🎯 New Challenge</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.tertiaryButton}
            onPress={onHome}
            activeOpacity={0.8}
          >
            <Text style={styles.tertiaryButtonText}>🏠 Home</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingVertical: 24,
    alignItems: 'center',
    maxWidth: isTablet ? 600 : undefined,
    width: '100%',
    alignSelf: 'center',
  },
  resultHeader: {
    alignItems: 'center',
    marginBottom: 24,
  },
  newBestBanner: {
    backgroundColor: `${COLORS.gold}20`,
    borderWidth: 2,
    borderColor: COLORS.gold,
    borderRadius: 12,
    paddingHorizontal: 20,
    paddingVertical: 8,
    marginBottom: 16,
  },
  newBestText: {
    color: COLORS.gold,
    fontSize: isTablet ? 18 : 15,
    fontWeight: '800',
    letterSpacing: 1,
  },
  trophyEmoji: {
    fontSize: isTablet ? 80 : 64,
    marginBottom: 8,
    textAlign: 'center',
  },
  ratingText: {
    color: COLORS.text,
    fontSize: isTablet ? 28 : 24,
    fontWeight: '800',
    marginBottom: 8,
    textAlign: 'center',
  },
  scoreCard: {
    backgroundColor: COLORS.cardBg,
    borderRadius: 20,
    padding: 24,
    width: '100%',
    marginBottom: 16,
    borderWidth: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  mainScore: {
    alignItems: 'center',
    marginBottom: 16,
  },
  mainScoreValue: {
    fontSize: isTablet ? 80 : 64,
    fontWeight: '900',
    lineHeight: isTablet ? 90 : 74,
  },
  mainScoreLabel: {
    color: COLORS.textSecondary,
    fontSize: isTablet ? 18 : 15,
    marginTop: 4,
  },
  divider: {
    height: 1,
    backgroundColor: `${COLORS.textMuted}30`,
    marginBottom: 16,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    color: COLORS.text,
    fontSize: isTablet ? 28 : 22,
    fontWeight: '800',
  },
  statLabel: {
    color: COLORS.textMuted,
    fontSize: 11,
    marginTop: 2,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  bestCard: {
    backgroundColor: COLORS.cardBg,
    borderRadius: 16,
    padding: 16,
    width: '100%',
    marginBottom: 24,
    borderWidth: 1,
    borderColor: `${COLORS.textMuted}30`,
  },
  bestCardTitle: {
    color: COLORS.textSecondary,
    fontSize: 13,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 12,
  },
  bestRow: {
    gap: 8,
  },
  bestItem: {
    gap: 6,
  },
  bestOperation: {
    color: COLORS.text,
    fontSize: isTablet ? 16 : 14,
    fontWeight: '600',
  },
  bestScores: {
    gap: 4,
  },
  scoreComparison: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  scoreBefore: {
    color: COLORS.textSecondary,
    fontSize: isTablet ? 24 : 20,
    fontWeight: '700',
    minWidth: 30,
  },
  scoreArrow: {
    color: COLORS.textMuted,
    fontSize: 16,
  },
  scoreAfter: {
    fontSize: isTablet ? 28 : 24,
    fontWeight: '900',
  },
  improvement: {
    color: COLORS.success,
    fontSize: 14,
    fontWeight: '600',
  },
  firstRecord: {
    color: COLORS.gold,
    fontSize: 14,
    fontWeight: '600',
  },
  toBest: {
    color: COLORS.textMuted,
    fontSize: 13,
  },
  actions: {
    width: '100%',
    gap: 12,
  },
  primaryButton: {
    borderRadius: 14,
    paddingVertical: 18,
    alignItems: 'center',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 6,
  },
  primaryButtonText: {
    color: COLORS.text,
    fontSize: isTablet ? 22 : 18,
    fontWeight: '800',
  },
  secondaryButton: {
    backgroundColor: COLORS.cardBg,
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: COLORS.primary,
  },
  secondaryButtonText: {
    color: COLORS.primary,
    fontSize: isTablet ? 18 : 16,
    fontWeight: '700',
  },
  tertiaryButton: {
    paddingVertical: 14,
    alignItems: 'center',
  },
  tertiaryButtonText: {
    color: COLORS.textSecondary,
    fontSize: isTablet ? 16 : 14,
    fontWeight: '600',
  },
});

export default ResultsScreen;
