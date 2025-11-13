import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ViewStyle } from 'react-native';
import { isTablet } from '@/utils/deviceUtils';

interface GameControlsProps {
  leftTeamKey: 'home' | 'away';
  leftTeamName: string;
  leftTeamStyle?: ViewStyle;
  rightTeamKey: 'home' | 'away';
  rightTeamName: string;
  rightTeamStyle?: ViewStyle;
  onLeftPoint: () => void;
  onRightPoint: () => void;
  onLeftRotate: () => void;
  onRightRotate: () => void;
  onCourtSwap: () => void;
}

export const GameControls: React.FC<GameControlsProps> = ({
  leftTeamKey,
  leftTeamName,
  leftTeamStyle,
  rightTeamKey,
  rightTeamName,
  rightTeamStyle,
  onLeftPoint,
  onRightPoint,
  onLeftRotate,
  onRightRotate,
  onCourtSwap,
}) => {
  const bottomMargin = isTablet() ? 20 : 4;

  return (
    <View style={[styles.controls, { marginBottom: bottomMargin }]}>
      <TouchableOpacity style={[styles.rotateBtn, leftTeamStyle]} onPress={onLeftRotate}>
        <Text style={styles.btnText}>↻</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.controlBtn, leftTeamStyle]} onPress={onLeftPoint}>
        <Text style={styles.btnText}>Punto {leftTeamName}</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.swapBtn} onPress={onCourtSwap}>
        <Text style={styles.btnText}>⇄</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.controlBtn, rightTeamStyle]} onPress={onRightPoint}>
        <Text style={styles.btnText}>Punto {rightTeamName}</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.rotateBtn, rightTeamStyle]} onPress={onRightRotate}>
        <Text style={styles.btnText}>↻</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  controls: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 6,
    paddingHorizontal: 8,
    paddingVertical: 4,
    backgroundColor: '#0f172a',
  },
  controlBtn: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 6,
    alignItems: 'center',
  },
  rotateBtn: {
    width: 36,
    height: 36,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#1f2937',
  },
  swapBtn: {
    width: 36,
    height: 36,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#312e81',
  },
  // Per-team button colors are injected via leftTeamStyle/rightTeamStyle
  btnText: {
    color: '#e5e7eb',
    fontWeight: '700',
    fontSize: 11,
  },
});
