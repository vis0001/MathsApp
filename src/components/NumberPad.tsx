import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { COLORS } from '../constants';

const { width } = Dimensions.get('window');
const isTablet = width >= 768;

interface NumberPadProps {
  onPress: (value: string) => void;
  onDelete: () => void;
  onSubmit: () => void;
  disabled?: boolean;
}

const PAD_KEYS = [
  ['1', '2', '3'],
  ['4', '5', '6'],
  ['7', '8', '9'],
  ['DEL', '0', 'OK'],
];

const NumberPad: React.FC<NumberPadProps> = ({ onPress, onDelete, onSubmit, disabled }) => {
  const buttonSize = isTablet ? 90 : 72;

  const renderKey = (key: string) => {
    const isDelete = key === 'DEL';
    const isSubmit = key === 'OK';

    const handlePress = () => {
      if (disabled) return;
      if (isDelete) {
        onDelete();
      } else if (isSubmit) {
        onSubmit();
      } else {
        onPress(key);
      }
    };

    return (
      <TouchableOpacity
        key={key}
        style={[
          styles.key,
          { width: buttonSize, height: buttonSize, borderRadius: buttonSize / 2 },
          isDelete && styles.deleteKey,
          isSubmit && styles.submitKey,
          disabled && styles.disabledKey,
        ]}
        onPress={handlePress}
        activeOpacity={0.7}
      >
        <Text
          style={[
            styles.keyText,
            isDelete && styles.deleteKeyText,
            isSubmit && styles.submitKeyText,
          ]}
        >
          {key}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      {PAD_KEYS.map((row, rowIndex) => (
        <View key={rowIndex} style={styles.row}>
          {row.map((key) => renderKey(key))}
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    gap: 10,
  },
  row: {
    flexDirection: 'row',
    gap: 10,
    justifyContent: 'center',
  },
  key: {
    backgroundColor: COLORS.numberPadBg,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
  },
  keyText: {
    fontSize: isTablet ? 28 : 22,
    fontWeight: '700',
    color: COLORS.text,
  },
  deleteKey: {
    backgroundColor: '#8B4E4E',
  },
  deleteKeyText: {
    color: '#FFB3B3',
    fontSize: isTablet ? 22 : 18,
  },
  submitKey: {
    backgroundColor: COLORS.success,
  },
  submitKeyText: {
    color: COLORS.background,
    fontWeight: '800',
    fontSize: isTablet ? 24 : 20,
  },
  disabledKey: {
    opacity: 0.4,
  },
});

export default NumberPad;
