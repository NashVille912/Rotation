import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface SetTransitionProps {
  visible: boolean;
  winnerName: string;
  currentSet: number;
  homeSetsWon: number;
  awaySetsWon: number;
}

export const SetTransition: React.FC<SetTransitionProps> = ({
  visible,
  winnerName,
  currentSet,
  homeSetsWon,
  awaySetsWon,
}) => {
  if (!visible) return null;
  return (
    <View style={styles.overlay}>
      <View style={styles.content}>
        <Text style={styles.title}>🏐 ¡Set Ganado!</Text>
        <Text style={styles.winner}>{winnerName}</Text>
        <Text style={styles.score}>{homeSetsWon} - {awaySetsWon}</Text>
        <Text style={styles.next}>Preparando Set {currentSet + 1}...</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.5)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    backgroundColor: '#0f172a',
    padding: 24,
    borderRadius: 16,
    alignItems: 'center',
    gap: 6,
    width: '80%',
  },
  title: { color: '#f8fafc', fontSize: 18, fontWeight: '700' },
  winner: { color: '#f1f5f9', fontSize: 22, fontWeight: '800' },
  score: { color: '#e2e8f0', fontSize: 18 },
  next: { color: '#94a3b8' },
});
