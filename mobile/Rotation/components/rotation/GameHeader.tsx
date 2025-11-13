import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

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
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.teamInfo}>
        <Text style={[styles.teamName, { color: leftTeamColor }]}>{leftTeamName}</Text>
        <Text style={styles.score}>{leftTeamScore}</Text>
        <Text style={styles.sets}>Sets: {leftTeamSets}</Text>
      </View>

      <View style={styles.centerInfo}>
        <Text style={styles.setIndicator}>Set: {currentSet} / {totalSets}</Text>
        {/* <Text style={styles.format}>Best of {totalSets}</Text> */}
        <Text style={styles.format}>{points} puntos</Text>
      </View>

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
});
