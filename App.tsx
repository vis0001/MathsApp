import React, { useState, useCallback } from 'react';
import { StyleSheet, View, SafeAreaView, Platform } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Operation, Difficulty, GameScore, Screen } from './src/types';
import { COLORS } from './src/constants';
import HomeScreen from './src/screens/HomeScreen';
import MenuScreen from './src/screens/MenuScreen';
import GameScreen from './src/screens/GameScreen';
import ResultsScreen from './src/screens/ResultsScreen';
import LeaderboardScreen from './src/screens/LeaderboardScreen';

interface AppState {
  screen: Screen;
  playerName: string;
  selectedOperation: Operation | null;
  selectedDifficulty: Difficulty | null;
  lastScore: GameScore | null;
  isNewBest: boolean;
  previousBest: number;
}

const INITIAL_STATE: AppState = {
  screen: 'home',
  playerName: '',
  selectedOperation: null,
  selectedDifficulty: null,
  lastScore: null,
  isNewBest: false,
  previousBest: 0,
};

export default function App() {
  const [appState, setAppState] = useState<AppState>(INITIAL_STATE);

  const navigate = useCallback((screen: Screen, updates?: Partial<AppState>) => {
    setAppState((prev) => ({ ...prev, screen, ...updates }));
  }, []);

  const renderScreen = () => {
    switch (appState.screen) {
      case 'home':
        return (
          <HomeScreen
            onStart={(name) => navigate('menu', { playerName: name })}
            onLeaderboard={(name) => navigate('leaderboard', { playerName: name })}
          />
        );

      case 'menu':
        return (
          <MenuScreen
            playerName={appState.playerName}
            onSelect={(op, diff) =>
              navigate('game', { selectedOperation: op, selectedDifficulty: diff })
            }
            onBack={() => navigate('home')}
          />
        );

      case 'game':
        if (!appState.selectedOperation || !appState.selectedDifficulty) {
          navigate('menu');
          return null;
        }
        return (
          <GameScreen
            playerName={appState.playerName}
            operation={appState.selectedOperation}
            difficulty={appState.selectedDifficulty}
            onGameOver={(score, isNewBest, previousBest) =>
              navigate('results', { lastScore: score, isNewBest, previousBest })
            }
            onBack={() => navigate('menu')}
          />
        );

      case 'results':
        if (!appState.lastScore) {
          navigate('menu');
          return null;
        }
        return (
          <ResultsScreen
            score={appState.lastScore}
            isNewBest={appState.isNewBest}
            previousBest={appState.previousBest}
            onPlayAgain={() =>
              navigate('game', {
                selectedOperation: appState.lastScore!.operation,
                selectedDifficulty: appState.lastScore!.difficulty,
              })
            }
            onMenu={() => navigate('menu')}
            onHome={() => navigate('home')}
          />
        );

      case 'leaderboard':
        return (
          <LeaderboardScreen
            playerName={appState.playerName}
            onBack={() => navigate(appState.lastScore ? 'results' : 'home')}
          />
        );

      default:
        return null;
    }
  };

  return (
    <View style={styles.root}>
      <StatusBar style="light" />
      <SafeAreaView style={styles.safeArea}>
        {renderScreen()}
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
});
