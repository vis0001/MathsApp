import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS } from '../constants';

interface StarRatingProps {
  stars: number;
  maxStars?: number;
  size?: number;
}

const StarRating: React.FC<StarRatingProps> = ({ stars, maxStars = 5, size = 36 }) => {
  return (
    <View style={styles.container}>
      {Array.from({ length: maxStars }, (_, i) => (
        <Text key={i} style={[styles.star, { fontSize: size }]}>
          {i < stars ? '⭐' : '☆'}
        </Text>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  star: {
    marginHorizontal: 2,
  },
});

export default StarRating;
