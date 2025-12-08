import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import { getPlayerSize } from '@/utils/deviceUtils';

interface PlayerProps {
  number: number;
  position: number;
  isServer: boolean;
  teamType: 'home' | 'away';
  style?: ViewStyle;
  onPress: () => void;
}

export const Player: React.FC<PlayerProps> = ({
  number,
  position,
  isServer,
  teamType,
  style,
  onPress,
}) => {
  const playerSize = getPlayerSize();
  const dynamicStyles = {
    width: playerSize,
    height: playerSize,
    borderRadius: playerSize / 2,
  };

  return (
    <View style={styles.playerSlot}>
      <TouchableOpacity
        onPress={onPress}
        style={[
          styles.player,
          dynamicStyles,
          teamType === 'home' ? styles.homePlayer : styles.awayPlayer,
          isServer && styles.server,
          style,
        ]}
      >
        {isServer && (
          <View style={styles.serverBadge}>
            <Text style={styles.serverBadgeText}>🏐</Text>
          </View>
        )}
        <Text style={[styles.playerNumber, { fontSize: playerSize * 0.36 }]}>{number}</Text>
      </TouchableOpacity>
      <Text style={styles.positionLabel}>P{position}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  playerSlot: {
    alignItems: 'center',
    gap: 2,
  },
  player: {
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  homePlayer: {
    borderColor: '#0ea5e9',
  },
  awayPlayer: {
    borderColor: '#f97316',
  },
  server: {
    shadowColor: '#fbbf24',
    shadowOpacity: 0.9,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 1 },
    elevation: 4,
    borderWidth: 4,
    borderColor: '#fbbf24',
    
  },
  playerNumber: {
    color: '#fff',
    fontWeight: '700' as TextStyle['fontWeight'],
  },
  serverBadge: {
    position: 'absolute',
    top: -8,
    right: -8,
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: '#fbbe248e',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 6,
  },
  serverBadgeText: {
    fontSize: 12,
    lineHeight: 12,
  },
  positionLabel: {
    fontSize: 9,
    color: '#94a3b8',
    fontWeight: '600',
  },
});
