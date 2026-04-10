import React, { useEffect, useRef, useState } from 'react';
import { View, Text, StyleSheet, Animated, Dimensions } from 'react-native';
import { COLORS } from '../constants';

const { width } = Dimensions.get('window');
const isTablet = width >= 768;

interface TimerProps {
  totalSeconds: number;
  onTimeUp: () => void;
  isRunning: boolean;
}

const Timer: React.FC<TimerProps> = ({ totalSeconds, onTimeUp, isRunning }) => {
  const [remaining, setRemaining] = useState(totalSeconds);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    setRemaining(totalSeconds);
  }, [totalSeconds]);

  useEffect(() => {
    if (!isRunning) {
      if (intervalRef.current) clearInterval(intervalRef.current);
      return;
    }

    intervalRef.current = setInterval(() => {
      setRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(intervalRef.current!);
          onTimeUp();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isRunning]);

  useEffect(() => {
    if (remaining <= 10 && remaining > 0 && isRunning) {
      // Pulse animation when time is low
      Animated.sequence([
        Animated.timing(pulseAnim, { toValue: 1.2, duration: 200, useNativeDriver: true }),
        Animated.timing(pulseAnim, { toValue: 1, duration: 200, useNativeDriver: true }),
      ]).start();
    }
  }, [remaining]);

  const percentage = (remaining / totalSeconds) * 100;
  const isLow = remaining <= 10;
  const isMedium = remaining <= 20;

  const barColor = isLow
    ? COLORS.error
    : isMedium
    ? COLORS.accent
    : COLORS.success;

  const formatTime = (secs: number): string => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.timeDisplay, { transform: [{ scale: pulseAnim }] }]}>
        <Text style={[styles.timeText, { color: isLow ? COLORS.error : COLORS.text }]}>
          ⏱ {formatTime(remaining)}
        </Text>
      </Animated.View>
      <View style={styles.progressTrack}>
        <View
          style={[
            styles.progressBar,
            { width: `${percentage}%`, backgroundColor: barColor },
          ]}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    width: '100%',
  },
  timeDisplay: {
    marginBottom: 6,
  },
  timeText: {
    fontSize: isTablet ? 32 : 26,
    fontWeight: '800',
    color: COLORS.text,
    letterSpacing: 1,
  },
  progressTrack: {
    width: '90%',
    height: 8,
    backgroundColor: COLORS.surfaceLight,
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressBar: {
    height: '100%',
    borderRadius: 4,
  },
});

export default Timer;
