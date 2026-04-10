import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Animated,
  Dimensions,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { COLORS } from '../constants';
import { loadPlayerName, savePlayerName } from '../utils/storage';

const { width } = Dimensions.get('window');
const isTablet = width >= 768;

interface HomeScreenProps {
  onStart: (playerName: string) => void;
  onLeaderboard: (playerName: string) => void;
}

const HomeScreen: React.FC<HomeScreenProps> = ({ onStart, onLeaderboard }) => {
  const [playerName, setPlayerName] = useState('');
  const [nameError, setNameError] = useState('');
  const bounceAnim = useRef(new Animated.Value(0)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.8)).current;

  useEffect(() => {
    loadPlayerName().then((name) => {
      if (name) setPlayerName(name);
    });

    // Entrance animation
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 800, useNativeDriver: true }),
      Animated.spring(scaleAnim, { toValue: 1, useNativeDriver: true, tension: 80, friction: 6 }),
    ]).start();

    // Bouncing title animation
    const bounce = () => {
      Animated.sequence([
        Animated.timing(bounceAnim, { toValue: -12, duration: 600, useNativeDriver: true }),
        Animated.timing(bounceAnim, { toValue: 0, duration: 600, useNativeDriver: true }),
      ]).start(() => setTimeout(bounce, 2000));
    };
    setTimeout(bounce, 800);
  }, []);

  const handleStart = () => {
    const trimmed = playerName.trim();
    if (!trimmed) {
      setNameError('Please enter your name! 😊');
      return;
    }
    if (trimmed.length < 2) {
      setNameError('Name must be at least 2 characters');
      return;
    }
    setNameError('');
    savePlayerName(trimmed);
    onStart(trimmed);
  };

  const handleLeaderboard = () => {
    const trimmed = playerName.trim();
    savePlayerName(trimmed || 'Player');
    onLeaderboard(trimmed || 'Player');
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
      >
        <Animated.View
          style={[
            styles.content,
            { opacity: fadeAnim, transform: [{ scale: scaleAnim }] },
          ]}
        >
          {/* Logo Area */}
          <Animated.View
            style={[styles.logoContainer, { transform: [{ translateY: bounceAnim }] }]}
          >
            <Text style={styles.logoEmoji}>🧮</Text>
            <Text style={styles.appTitle}>MathsApp</Text>
            <Text style={styles.appSubtitle}>for Kids</Text>
          </Animated.View>

          {/* Math symbols decoration */}
          <View style={styles.symbolsRow}>
            {['➕', '➖', '✖️', '➗'].map((sym, i) => (
              <Text key={i} style={styles.symbolDecoration}>{sym}</Text>
            ))}
          </View>

          {/* Name Input Card */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>👋 Who's Playing?</Text>
            <TextInput
              style={[styles.nameInput, nameError ? styles.inputError : null]}
              placeholder="Enter your name..."
              placeholderTextColor={COLORS.textMuted}
              value={playerName}
              onChangeText={(text) => {
                setPlayerName(text);
                if (nameError) setNameError('');
              }}
              maxLength={20}
              returnKeyType="done"
              onSubmitEditing={handleStart}
            />
            {nameError ? <Text style={styles.errorText}>{nameError}</Text> : null}

            <TouchableOpacity
              style={styles.startButton}
              onPress={handleStart}
              activeOpacity={0.8}
            >
              <Text style={styles.startButtonText}>🚀 Start Playing!</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.leaderboardButton}
              onPress={handleLeaderboard}
              activeOpacity={0.8}
            >
              <Text style={styles.leaderboardButtonText}>🏆 Best Scores</Text>
            </TouchableOpacity>
          </View>

          {/* Features preview */}
          <View style={styles.featuresContainer}>
            <Text style={styles.featuresTitle}>What you can practice:</Text>
            <View style={styles.featuresGrid}>
              {[
                { icon: '➕', label: 'Addition' },
                { icon: '➖', label: 'Subtraction' },
                { icon: '✖️', label: 'Multiplication' },
                { icon: '➗', label: 'Division' },
              ].map((f) => (
                <View key={f.label} style={styles.featureChip}>
                  <Text style={styles.featureIcon}>{f.icon}</Text>
                  <Text style={styles.featureLabel}>{f.label}</Text>
                </View>
              ))}
            </View>
          </View>

          <Text style={styles.footer}>⏱ 60-second challenges • 4 difficulty levels</Text>
        </Animated.View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  container: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 40,
    paddingHorizontal: 20,
  },
  content: {
    width: '100%',
    maxWidth: isTablet ? 600 : 400,
    alignItems: 'center',
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 16,
  },
  logoEmoji: {
    fontSize: isTablet ? 80 : 64,
    marginBottom: 8,
  },
  appTitle: {
    fontSize: isTablet ? 52 : 42,
    fontWeight: '900',
    color: COLORS.text,
    letterSpacing: 2,
    textShadowColor: COLORS.primary,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 20,
  },
  appSubtitle: {
    fontSize: isTablet ? 22 : 18,
    color: COLORS.accent,
    fontWeight: '600',
    letterSpacing: 4,
    textTransform: 'uppercase',
    marginTop: 4,
  },
  symbolsRow: {
    flexDirection: 'row',
    gap: 20,
    marginBottom: 24,
  },
  symbolDecoration: {
    fontSize: 28,
    opacity: 0.7,
  },
  card: {
    backgroundColor: COLORS.cardBg,
    borderRadius: 20,
    padding: 24,
    width: '100%',
    marginBottom: 20,
    borderWidth: 1,
    borderColor: `${COLORS.primary}40`,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  cardTitle: {
    fontSize: isTablet ? 22 : 18,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 14,
    textAlign: 'center',
  },
  nameInput: {
    backgroundColor: COLORS.surfaceLight,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: isTablet ? 20 : 17,
    color: COLORS.text,
    borderWidth: 2,
    borderColor: 'transparent',
    marginBottom: 8,
  },
  inputError: {
    borderColor: COLORS.error,
  },
  errorText: {
    color: COLORS.error,
    fontSize: 13,
    marginBottom: 8,
    marginLeft: 4,
  },
  startButton: {
    backgroundColor: COLORS.primary,
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 12,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.5,
    shadowRadius: 8,
    elevation: 6,
  },
  startButtonText: {
    color: COLORS.text,
    fontSize: isTablet ? 22 : 18,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  leaderboardButton: {
    borderWidth: 2,
    borderColor: COLORS.accent,
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 10,
  },
  leaderboardButtonText: {
    color: COLORS.accent,
    fontSize: isTablet ? 18 : 15,
    fontWeight: '700',
  },
  featuresContainer: {
    width: '100%',
    marginBottom: 16,
  },
  featuresTitle: {
    color: COLORS.textSecondary,
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 10,
  },
  featuresGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 8,
  },
  featureChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.cardBg,
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 8,
    gap: 6,
    borderWidth: 1,
    borderColor: `${COLORS.textSecondary}30`,
  },
  featureIcon: {
    fontSize: 16,
  },
  featureLabel: {
    color: COLORS.textSecondary,
    fontSize: 13,
    fontWeight: '600',
  },
  footer: {
    color: COLORS.textMuted,
    fontSize: 12,
    textAlign: 'center',
  },
});

export default HomeScreen;
