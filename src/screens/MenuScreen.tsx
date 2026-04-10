import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Animated,
  Dimensions,
} from 'react-native';
import { Operation, Difficulty, BestScoresMap } from '../types';
import {
  COLORS,
  OPERATION_LABELS,
  OPERATION_EMOJIS,
  DIFFICULTY_LABELS,
  DIFFICULTY_DESCRIPTIONS,
  DIFFICULTY_EMOJIS,
  OPERATION_COLORS,
  DIFFICULTY_COLORS,
} from '../constants';
import { loadBestScores, getBestScoreKey } from '../utils/storage';

const { width } = Dimensions.get('window');
const isTablet = width >= 768;

interface MenuScreenProps {
  playerName: string;
  onSelect: (operation: Operation, difficulty: Difficulty) => void;
  onBack: () => void;
}

const MenuScreen: React.FC<MenuScreenProps> = ({ playerName, onSelect, onBack }) => {
  const [selectedOperation, setSelectedOperation] = useState<Operation | null>(null);
  const [selectedDifficulty, setSelectedDifficulty] = useState<Difficulty | null>(null);
  const [bestScores, setBestScores] = useState<BestScoresMap>({});
  const fadeAnim = useRef(new Animated.Value(0)).current;

  const OPERATIONS: Operation[] = ['addition', 'subtraction', 'multiplication', 'division'];
  const DIFFICULTIES: Difficulty[] = ['easy', 'medium', 'hard', 'expert'];

  useEffect(() => {
    Animated.timing(fadeAnim, { toValue: 1, duration: 500, useNativeDriver: true }).start();
    loadBestScores().then(setBestScores);
  }, []);

  const handlePlay = () => {
    if (selectedOperation && selectedDifficulty) {
      onSelect(selectedOperation, selectedDifficulty);
    }
  };

  const getBestForCombo = (op: Operation, diff: Difficulty) => {
    const key = getBestScoreKey(op, diff);
    return bestScores[key] || null;
  };

  const getBestForOperation = (op: Operation) => {
    return DIFFICULTIES.reduce((max, diff) => {
      const score = getBestForCombo(op, diff);
      if (score && score.correctAnswers > max) return score.correctAnswers;
      return max;
    }, 0);
  };

  return (
    <Animated.View style={[styles.container, { opacity: fadeAnim }]}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={onBack} style={styles.backButton}>
            <Text style={styles.backText}>← Back</Text>
          </TouchableOpacity>
          <Text style={styles.greeting}>Hi, {playerName}! 👋</Text>
          <Text style={styles.headerTitle}>Choose Your Challenge</Text>
        </View>

        {/* Operation Selection */}
        <Text style={styles.sectionTitle}>1. Pick an Operation</Text>
        <View style={styles.operationGrid}>
          {OPERATIONS.map((op) => {
            const best = getBestForOperation(op);
            const isSelected = selectedOperation === op;
            const color = OPERATION_COLORS[op];
            return (
              <TouchableOpacity
                key={op}
                style={[
                  styles.operationCard,
                  { borderColor: isSelected ? color : 'transparent' },
                  isSelected && { backgroundColor: `${color}20` },
                ]}
                onPress={() => setSelectedOperation(op)}
                activeOpacity={0.75}
              >
                <Text style={styles.opEmoji}>{OPERATION_EMOJIS[op]}</Text>
                <Text style={[styles.opLabel, isSelected && { color }]}>
                  {OPERATION_LABELS[op]}
                </Text>
                {best > 0 && (
                  <View style={styles.bestBadge}>
                    <Text style={styles.bestBadgeText}>Best: {best}</Text>
                  </View>
                )}
                {isSelected && (
                  <View style={[styles.selectedDot, { backgroundColor: color }]} />
                )}
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Difficulty Selection */}
        {selectedOperation && (
          <>
            <Text style={styles.sectionTitle}>2. Pick a Difficulty</Text>
            <View style={styles.difficultyList}>
              {DIFFICULTIES.map((diff) => {
                const best = selectedOperation ? getBestForCombo(selectedOperation, diff) : null;
                const isSelected = selectedDifficulty === diff;
                const color = DIFFICULTY_COLORS[diff];
                return (
                  <TouchableOpacity
                    key={diff}
                    style={[
                      styles.difficultyCard,
                      { borderColor: isSelected ? color : `${COLORS.textMuted}30` },
                      isSelected && { backgroundColor: `${color}20` },
                    ]}
                    onPress={() => setSelectedDifficulty(diff)}
                    activeOpacity={0.75}
                  >
                    <View style={styles.difficultyLeft}>
                      <Text style={styles.diffEmoji}>{DIFFICULTY_EMOJIS[diff]}</Text>
                      <View>
                        <Text style={[styles.diffLabel, isSelected && { color }]}>
                          {DIFFICULTY_LABELS[diff]}
                        </Text>
                        <Text style={styles.diffDescription}>
                          {DIFFICULTY_DESCRIPTIONS[diff]}
                        </Text>
                      </View>
                    </View>
                    {best ? (
                      <View style={styles.diffBest}>
                        <Text style={styles.diffBestValue}>{best.correctAnswers}</Text>
                        <Text style={styles.diffBestLabel}>best</Text>
                      </View>
                    ) : (
                      <Text style={styles.noBest}>No record</Text>
                    )}
                  </TouchableOpacity>
                );
              })}
            </View>
          </>
        )}

        {/* Play Button */}
        {selectedOperation && selectedDifficulty && (
          <TouchableOpacity
            style={styles.playButton}
            onPress={handlePlay}
            activeOpacity={0.8}
          >
            <Text style={styles.playButtonText}>
              🚀 Play {OPERATION_LABELS[selectedOperation]} - {DIFFICULTY_LABELS[selectedDifficulty]}!
            </Text>
          </TouchableOpacity>
        )}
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
    paddingBottom: 40,
  },
  header: {
    paddingTop: 20,
    paddingBottom: 16,
  },
  backButton: {
    marginBottom: 12,
  },
  backText: {
    color: COLORS.primary,
    fontSize: 16,
    fontWeight: '600',
  },
  greeting: {
    color: COLORS.textSecondary,
    fontSize: isTablet ? 18 : 15,
  },
  headerTitle: {
    color: COLORS.text,
    fontSize: isTablet ? 32 : 26,
    fontWeight: '900',
    marginTop: 4,
  },
  sectionTitle: {
    color: COLORS.accent,
    fontSize: isTablet ? 18 : 15,
    fontWeight: '700',
    marginBottom: 12,
    marginTop: 8,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  operationGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 20,
  },
  operationCard: {
    backgroundColor: COLORS.cardBg,
    borderRadius: 16,
    padding: isTablet ? 20 : 16,
    alignItems: 'center',
    borderWidth: 2,
    width: isTablet ? '22%' : '45%',
    minWidth: isTablet ? undefined : 140,
    flex: isTablet ? 1 : undefined,
    position: 'relative',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  opEmoji: {
    fontSize: isTablet ? 40 : 32,
    marginBottom: 8,
  },
  opLabel: {
    color: COLORS.text,
    fontSize: isTablet ? 16 : 14,
    fontWeight: '700',
    textAlign: 'center',
  },
  bestBadge: {
    backgroundColor: `${COLORS.gold}20`,
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 3,
    marginTop: 6,
  },
  bestBadgeText: {
    color: COLORS.gold,
    fontSize: 11,
    fontWeight: '600',
  },
  selectedDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    position: 'absolute',
    top: 8,
    right: 8,
  },
  difficultyList: {
    gap: 10,
    marginBottom: 20,
  },
  difficultyCard: {
    backgroundColor: COLORS.cardBg,
    borderRadius: 14,
    padding: 16,
    borderWidth: 2,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    maxWidth: isTablet ? 600 : undefined,
  },
  difficultyLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  diffEmoji: {
    fontSize: 20,
  },
  diffLabel: {
    color: COLORS.text,
    fontSize: isTablet ? 18 : 16,
    fontWeight: '700',
  },
  diffDescription: {
    color: COLORS.textSecondary,
    fontSize: 12,
    marginTop: 2,
  },
  diffBest: {
    alignItems: 'center',
  },
  diffBestValue: {
    color: COLORS.gold,
    fontSize: isTablet ? 24 : 20,
    fontWeight: '800',
  },
  diffBestLabel: {
    color: COLORS.textMuted,
    fontSize: 10,
  },
  noBest: {
    color: COLORS.textMuted,
    fontSize: 12,
  },
  playButton: {
    backgroundColor: COLORS.primary,
    borderRadius: 16,
    paddingVertical: 18,
    alignItems: 'center',
    marginTop: 8,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.5,
    shadowRadius: 10,
    elevation: 8,
    maxWidth: isTablet ? 600 : undefined,
  },
  playButtonText: {
    color: COLORS.text,
    fontSize: isTablet ? 22 : 18,
    fontWeight: '800',
  },
});

export default MenuScreen;
