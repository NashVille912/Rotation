import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';

interface GameHeaderProps {
  leftTeamName: string;
  leftTeamColor: string;
  leftTeamScore: number;
  leftTeamSets: number;
  rightTeamName: string;
  rightTeamColor: string;
  rightTeamScore: number;
  rightTeamSets: number;
  currentSet: number;
  totalSets: 3 | 5;
  points: 15 | 25;
  onStartGame?: () => void;
  isTimerRunning?: boolean;
  onExit?: () => void;
  elapsedSeconds?: number;
  onToggleTimer?: () => void;
}

export const GameHeader: React.FC<GameHeaderProps> = ({
  leftTeamName,
  leftTeamColor,
  leftTeamScore,
  leftTeamSets,
  rightTeamName,
  rightTeamColor,
  rightTeamScore,
  rightTeamSets,
  currentSet,
  totalSets,
  points,
  onStartGame,
  isTimerRunning,
  onExit,
  elapsedSeconds,
  onToggleTimer,
}) => {

  const confirmExit = () => {
    Alert.alert('Salir del partido', '¿Estás seguro que quieres salir al menú principal? Se perderá el progreso actual.', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Salir', style: 'destructive', onPress: () => onExit && onExit() },
    ]);
  };

  const fmt = (s?: number) => {
    if (s === undefined || s === null) return '';
    const sec = Math.max(0, Math.floor(s));
    const hours = Math.floor(sec / 3600);
    const mins = Math.floor((sec % 3600) / 60);
    const secs = sec % 60;
    if (hours > 0) return `${String(hours).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  return (
    <View style={styles.container}>
      <View style={styles.teamInfo}>
        <Text style={[styles.teamName, { color: leftTeamColor }]}>{leftTeamName}</Text>
        <Text style={styles.score}>{leftTeamScore}</Text>
        <Text style={styles.sets}>Sets: {leftTeamSets}</Text>
      </View>

      <TouchableOpacity
        style={styles.smallBtn}
        onPress={() => { if (onToggleTimer) onToggleTimer(); else if (!isTimerRunning && onStartGame) onStartGame(); }}
      >
        <Text style={styles.smallBtnText}>
          {isTimerRunning ? 'Pausar' : (elapsedSeconds && elapsedSeconds > 0 ? 'Continuar' : 'Iniciar')}
        </Text>
      </TouchableOpacity>

      <View style={styles.centerInfo}>
        <Text style={styles.setIndicator}>Set: {currentSet} / {totalSets}</Text>
        <Text style={styles.timeText}>{fmt(elapsedSeconds)}</Text>
        <Text style={styles.format}>{points} puntos</Text>
      </View>

      <TouchableOpacity style={styles.smallBtn} onPress={confirmExit}>
        <Text style={styles.smallBtnText}>Salir</Text>
      </TouchableOpacity>

      <View style={styles.teamInfo}>
        <Text style={[styles.teamName, { color: rightTeamColor }]}>{rightTeamName}</Text>
        <Text style={styles.score}>{rightTeamScore}</Text>
        <Text style={styles.sets}>Sets: {rightTeamSets}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    paddingVertical: 4,
    backgroundColor: '#0f172a',
  },
  teamInfo: {
    alignItems: 'center',
    gap: 0,
    minWidth: 80,
  },
  teamName: {
    fontSize: 12,
    fontWeight: '700',
  },
  score: {
    fontSize: 26,
    fontWeight: '800',
    color: '#e2e8f0',
  },
  sets: {
    fontSize: 10,
    color: '#94a3b8',
  },
  centerInfo: {
    alignItems: 'center',
    gap: 1,
  },
  setIndicator: {
    color: '#cbd5e1',
    fontWeight: '600',
    fontSize: 11,
  },
  format: {
    color: '#94a3b8',
    fontSize: 11,
  },
  smallBtn: {
    backgroundColor: '#111827',
    paddingHorizontal: 8,
    paddingVertical: 6,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 6,
  },
  smallBtnText: {
    color: '#e5e7eb',
    fontWeight: '700',
    fontSize: 12,
  },
  timeText: {
    color: '#f1f5f9',
    fontWeight: '700',
    fontSize: 12,
    marginTop: 2,
  },
});
