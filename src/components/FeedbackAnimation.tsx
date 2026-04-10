import React, { useEffect, useRef } from 'react';
import { Animated, Text, StyleSheet } from 'react-native';
import { COLORS } from '../constants';

interface FeedbackAnimationProps {
  visible: boolean;
  isCorrect: boolean;
  message: string;
}

const FeedbackAnimation: React.FC<FeedbackAnimationProps> = ({ visible, isCorrect, message }) => {
  const opacity = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(0.5)).current;

  useEffect(() => {
    if (visible) {
      opacity.setValue(1);
      translateY.setValue(0);
      scale.setValue(0.5);

      Animated.parallel([
        Animated.spring(scale, { toValue: 1.1, useNativeDriver: true, tension: 200, friction: 5 }),
        Animated.timing(translateY, {
          toValue: -30,
          duration: 600,
          useNativeDriver: true,
        }),
        Animated.sequence([
          Animated.delay(400),
          Animated.timing(opacity, { toValue: 0, duration: 300, useNativeDriver: true }),
        ]),
      ]).start();
    }
  }, [visible, message]);

  if (!visible) return null;

  return (
    <Animated.View
      style={[
        styles.container,
        { opacity, transform: [{ translateY }, { scale }] },
      ]}
      pointerEvents="none"
    >
      <Text style={[styles.text, { color: isCorrect ? COLORS.success : COLORS.error }]}>
        {message}
      </Text>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: '50%',
    alignSelf: 'center',
    zIndex: 999,
    backgroundColor: 'rgba(0,0,0,0.7)',
    borderRadius: 16,
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  text: {
    fontSize: 28,
    fontWeight: '800',
    textAlign: 'center',
  },
});

export default FeedbackAnimation;
