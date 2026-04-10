import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Dimensions,
  Alert,
} from 'react-native';
import { GameScore, Operation, Difficulty } from '../types';
import {
  COLORS,
  OPERATION_LABELS,
  OPERATION_EMOJIS,
  DIFFICULTY_LABELS,
  OPERATION_COLORS,
  DIFFICULTY_COLORS,
} from '../constants';
import {
  loadBestScores,
  loadScoreHistory,
  getBestScoreKey,
  clearAllData,
} from '../utils/storage';
import StarRating from '../components/StarRating';
import { SCORE_RATINGS } from '../constants';

const { width } = Dimensions.get('window');
const isTablet = width >= 768;

const OPERATIONS: Operation[] = ['addition', 'subtraction', 'multiplication', 'division'];
const DIFFICULTIES: Difficulty[] = ['easy', 'medium', 'hard', 'expert'];

interface LeaderboardScreenProps {
  playerName: string;
  onBack: () => void;
}

type TabType = 'best' | 'history';

const LeaderboardScreen: React.FC<LeaderboardScreenProps> = ({ playerName, onBack }) => {
  const [activeTab, setActiveTab] = useState<TabType>('best');
  const [bestScores, setBestScores] = useState<Record<string, any>>({});
  const [history, setHistory] = useState<GameScore[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    const [scores, hist] = await Promise.all([loadBestScores(), loadScoreHistory()]);
    setBestScores(scores);
    setHistory(hist);
    setLoading(false);
  };

  const handleClearData = () => {
    Alert.alert(
      'Clear All Data?',
      'This will delete all your scores and records. This cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Clear',
          style: 'destructive',
          onPress: async () => {
            await clearAllData();
            await loadData();
          },
        },
      ]
    );
  };

  const getStars = (correctAnswers: number) => {
    const rating = SCORE_RATINGS.find(
      (r) => correctAnswers >= r.min && correctAnswers <= r.max
    );
    return rating?.stars || 1;
  };

  const formatDate = (dateStr: string) => {
    try {
      const d = new Date(dateStr);
      return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    } catch {
      return '';
    }
  };

  const renderBestScoresTab = () => {
    const hasAnyScore = OPERATIONS.some((op) =>
      DIFFICULTIES.some((diff) => bestScores[getBestScoreKey(op, diff)])
    );

    if (!hasAnyScore) {
      return (
        <View style={styles.emptyState}>
          <Text style={styles.emptyEmoji}>🎯</Text>
          <Text style={styles.emptyTitle}>No scores yet!</Text>
          <Text style={styles.emptySubtitle}>Play a game to set your first record.</Text>
        </View>
      );
    }

    return (
      <View style={styles.bestGrid}>
        {OPERATIONS.map((op) => {
          const opScores = DIFFICULTIES.map((diff) => ({
            diff,
            score: bestScores[getBestScoreKey(op, diff)],
          })).filter((s) => s.score);

          if (opScores.length === 0) return null;

          return (
            <View key={op} style={styles.opSection}>
              <View style={styles.opHeader}>
                <Text style={styles.opEmoji}>{OPERATION_EMOJIS[op]}</Text>
                <Text style={[styles.opTitle, { color: OPERATION_COLORS[op] }]}>
                  {OPERATION_LABELS[op]}
                </Text>
              </View>
              {opScores.map(({ diff, score }) => (
                <View key={diff} style={styles.bestRow}>
                  <View style={styles.bestLeft}>
                    <Text style={[styles.diffLabel, { color: DIFFICULTY_COLORS[diff] }]}>
                      {DIFFICULTY_LABELS[diff]}
                    </Text>
                    <Text style={styles.bestDate}>{formatDate(score.date)}</Text>
                  </View>
                  <View style={styles.bestRight}>
                    <StarRating stars={getStars(score.correctAnswers)} maxStars={5} size={14} />
                    <Text style={[styles.bestScore, { color: COLORS.gold }]}>
                      {score.correctAnswers}
                    </Text>
                    <Text style={styles.bestAccuracy}>
                      {score.totalAttempted > 0
                        ? `${Math.round((score.correctAnswers / score.totalAttempted) * 100)}%`
                        : '—'}
                    </Text>
                  </View>
                </View>
              ))}
            </View>
          );
        })}
      </View>
    );
  };

  const renderHistoryTab = () => {
    if (history.length === 0) {
      return (
        <View style={styles.emptyState}>
          <Text style={styles.emptyEmoji}>📜</Text>
          <Text style={styles.emptyTitle}>No history yet!</Text>
          <Text style={styles.emptySubtitle}>Your game history will appear here.</Text>
        </View>
      );
    }

    return (
      <View style={styles.historyList}>
        {history.map((item, index) => {
          const accuracy =
            item.totalAttempted > 0
              ? Math.round((item.correctAnswers / item.totalAttempted) * 100)
              : 0;
          const opColor = OPERATION_COLORS[item.operation];

          return (
            <View key={index} style={styles.historyItem}>
              <View style={[styles.historyColorBar, { backgroundColor: opColor }]} />
              <View style={styles.historyContent}>
                <View style={styles.historyTop}>
                  <Text style={[styles.historyOp, { color: opColor }]}>
                    {OPERATION_EMOJIS[item.operation]} {OPERATION_LABELS[item.operation]}
                  </Text>
                  <Text style={[styles.historyScore, { color: COLORS.gold }]}>
                    {item.correctAnswers}
                  </Text>
                </View>
                <View style={styles.historyBottom}>
                  <Text style={styles.historyDiff}>
                    {DIFFICULTY_LABELS[item.difficulty]} · {accuracy}% accuracy
                  </Text>
                  <Text style={styles.historyDate}>{formatDate(item.date)}</Text>
                </View>
              </View>
            </View>
          );
        })}
      </View>
    );
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.backButton}>
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.title}>🏆 Leaderboard</Text>
        <TouchableOpacity onPress={handleClearData} style={styles.clearButton}>
          <Text style={styles.clearText}>Clear</Text>
        </TouchableOpacity>
      </View>

      {/* Tabs */}
      <View style={styles.tabs}>
        {(['best', 'history'] as TabType[]).map((tab) => (
          <TouchableOpacity
            key={tab}
            style={[styles.tab, activeTab === tab && styles.activeTab]}
            onPress={() => setActiveTab(tab)}
          >
            <Text style={[styles.tabText, activeTab === tab && styles.activeTabText]}>
              {tab === 'best' ? '🥇 Best Scores' : '📜 History'}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {loading ? (
          <Text style={styles.loading}>Loading...</Text>
        ) : (
          <>
            {activeTab === 'best' ? renderBestScoresTab() : renderHistoryTab()}
          </>
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 20,
    paddingBottom: 12,
  },
  backButton: {},
  backText: {
    color: COLORS.primary,
    fontSize: 16,
    fontWeight: '600',
  },
  title: {
    color: COLORS.text,
    fontSize: isTablet ? 24 : 20,
    fontWeight: '800',
  },
  clearButton: {},
  clearText: {
    color: COLORS.error,
    fontSize: 14,
    fontWeight: '600',
  },
  tabs: {
    flexDirection: 'row',
    backgroundColor: COLORS.cardBg,
    borderRadius: 12,
    padding: 4,
    marginBottom: 16,
  },
  tab: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: 'center',
  },
  activeTab: {
    backgroundColor: COLORS.primary,
  },
  tabText: {
    color: COLORS.textSecondary,
    fontSize: isTablet ? 16 : 14,
    fontWeight: '600',
  },
  activeTabText: {
    color: COLORS.text,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 40,
  },
  emptyState: {
    alignItems: 'center',
    paddingTop: 60,
    gap: 8,
  },
  emptyEmoji: {
    fontSize: 60,
  },
  emptyTitle: {
    color: COLORS.text,
    fontSize: 22,
    fontWeight: '700',
  },
  emptySubtitle: {
    color: COLORS.textSecondary,
    fontSize: 15,
    textAlign: 'center',
  },
  bestGrid: {
    gap: 16,
    maxWidth: isTablet ? 600 : undefined,
    width: '100%',
    alignSelf: 'center',
  },
  opSection: {
    backgroundColor: COLORS.cardBg,
    borderRadius: 16,
    padding: 16,
    gap: 10,
  },
  opHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 4,
  },
  opEmoji: {
    fontSize: 22,
  },
  opTitle: {
    fontSize: isTablet ? 20 : 17,
    fontWeight: '800',
  },
  bestRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  bestLeft: {
    gap: 2,
  },
  diffLabel: {
    fontSize: isTablet ? 15 : 13,
    fontWeight: '700',
  },
  bestDate: {
    color: COLORS.textMuted,
    fontSize: 11,
  },
  bestRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  bestScore: {
    fontSize: isTablet ? 22 : 18,
    fontWeight: '900',
  },
  bestAccuracy: {
    color: COLORS.textSecondary,
    fontSize: 13,
    minWidth: 36,
    textAlign: 'right',
  },
  historyList: {
    gap: 10,
    maxWidth: isTablet ? 600 : undefined,
    width: '100%',
    alignSelf: 'center',
  },
  historyItem: {
    backgroundColor: COLORS.cardBg,
    borderRadius: 12,
    flexDirection: 'row',
    overflow: 'hidden',
  },
  historyColorBar: {
    width: 4,
  },
  historyContent: {
    flex: 1,
    padding: 12,
    gap: 4,
  },
  historyTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  historyOp: {
    fontSize: isTablet ? 16 : 14,
    fontWeight: '700',
  },
  historyScore: {
    fontSize: isTablet ? 22 : 18,
    fontWeight: '900',
  },
  historyBottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  historyDiff: {
    color: COLORS.textSecondary,
    fontSize: 12,
  },
  historyDate: {
    color: COLORS.textMuted,
    fontSize: 12,
  },
  loading: {
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginTop: 40,
    fontSize: 16,
  },
});

export default LeaderboardScreen;
