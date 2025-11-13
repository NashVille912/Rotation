import React from 'react';
import { Modal, View, Text, TouchableOpacity, StyleSheet, Platform } from 'react-native';

interface VictoryModalProps {
  visible: boolean;
  winner: string;
  homeTeam: string;
  awayTeam: string;
  homeSetsWon: number;
  awaySetsWon: number;
  homeColor: string;
  awayColor: string;
  onRestart: () => void;
  onNewMatch?: () => void;
  totalTimeSeconds?: number;
}

export const VictoryModal: React.FC<VictoryModalProps> = ({
  visible,
  winner,
  homeTeam,
  awayTeam,
  homeSetsWon,
  awaySetsWon,
  homeColor,
  awayColor,
  onRestart,
  onNewMatch,
  totalTimeSeconds,
}) => {
  const fmt = (s?: number) => {
    if (!s && s !== 0) return null;
    const sec = Math.max(0, Math.floor(s));
    const hours = Math.floor(sec / 3600);
    const mins = Math.floor((sec % 3600) / 60);
    const secs = sec % 60;
    if (hours > 0) return `${hours}h ${String(mins).padStart(2, '0')}m ${String(secs).padStart(2, '0')}s`;
    if (mins > 0) return `${mins}m ${String(secs).padStart(2, '0')}s`;
    return `${secs}s`;
  };
  return (
    <Modal
      visible={visible}
      transparent
      // Use a conservative animation on iOS to avoid potential Modal crashes
      animationType={Platform.OS === 'ios' ? 'slide' : 'fade'}
    >
      <View style={styles.overlay}>
        <View style={styles.card}>
          <Text style={styles.title}>🏆 ¡Partido Finalizado! 🏆</Text>
          <Text style={styles.winner}>{winner}</Text>
          <Text style={styles.subtitle}>¡Ganador del Partido!</Text>
          <View style={styles.finalScore}>
            <View style={styles.finalTeam}>
              <Text style={[styles.teamName, { color: awayColor }]}>{awayTeam}</Text>
              <Text style={styles.sets}>{awaySetsWon} sets</Text>
            </View>
            <Text style={styles.vs}>-</Text>
            <View style={styles.finalTeam}>
              <Text style={[styles.teamName, { color: homeColor }]}>{homeTeam}</Text>
              <Text style={styles.sets}>{homeSetsWon} sets</Text>
            </View>
          </View>
          {typeof totalTimeSeconds !== 'undefined' && (
            <Text style={[styles.subtitle, { marginTop: 8 }]}>Tiempo total: {fmt(totalTimeSeconds)}</Text>
          )}
          <View style={styles.actionsRow}>
            <TouchableOpacity style={[styles.actionBtn, styles.secondaryBtn]} onPress={onRestart}>
              <Text style={styles.secondaryText}>Revancha</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.actionBtn, styles.primaryBtn]} onPress={onNewMatch || onRestart}>
              <Text style={styles.primaryText}>Nuevo Partido</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  card: {
    width: '100%',
    borderRadius: 16,
    backgroundColor: '#0f172a',
    padding: 20,
    alignItems: 'center',
    gap: 8,
  },
  title: { color: '#f8fafc', fontSize: 20, fontWeight: '800' },
  winner: { color: '#f1f5f9', fontSize: 24, fontWeight: '800' },
  subtitle: { color: '#94a3b8' },
  finalScore: { flexDirection: 'row', alignItems: 'center', gap: 12, marginVertical: 8 },
  finalTeam: { alignItems: 'center' },
  teamName: { fontSize: 16, fontWeight: '700' },
  sets: { color: '#cbd5e1' },
  vs: { color: '#e2e8f0' },
  actionsRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 12,
  },
  actionBtn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  secondaryBtn: {
    backgroundColor: '#1e293b',
  },
  primaryBtn: {
    backgroundColor: '#10b981',
  },
  secondaryText: {
    color: '#e2e8f0',
    fontWeight: '700',
  },
  primaryText: {
    color: '#052e16',
    fontWeight: '800',
  },
});
