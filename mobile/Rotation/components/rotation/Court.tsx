import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { Player } from './Player';
import { getPlayerGap, getCourtPadding } from '@/utils/deviceUtils';

interface PlayerData {
  number: number;
  position: number;
}

interface CourtProps {
  players: PlayerData[];
  teamType: 'home' | 'away';
  side: 'left' | 'right';
  hasServe: boolean;
  playerStyle?: ViewStyle;
  onPlayerPress: (position: number) => void;
}

export const Court: React.FC<CourtProps> = ({
  players,
  teamType,
  side,
  hasServe,
  playerStyle,
  onPlayerPress,
}) => {
  const getPlayerByPosition = (pos: number) => players.find(p => p.position === pos);
  const isServer = (position: number) => position === 1 && hasServe;
  const gap = getPlayerGap();
  const padding = getCourtPadding();

  // Layout izquierdo: columna trasera (5,6,1) y columna delantera (4,3,2)
  const leftLayout = (
    <>
      <View style={[styles.column, { gap }]}>
        {[5, 6, 1].map(pos => {
          const p = getPlayerByPosition(pos);
          return p ? (
            <Player
              key={pos}
              number={p.number}
              position={pos}
              isServer={isServer(pos)}
              teamType={teamType}
              style={playerStyle}
              onPress={() => onPlayerPress(pos)}
            />
          ) : null;
        })}
      </View>
      <View style={[styles.column, { gap }]}>
        {[4, 3, 2].map(pos => {
          const p = getPlayerByPosition(pos);
          return p ? (
            <Player
              key={pos}
              number={p.number}
              position={pos}
              isServer={isServer(pos)}
              teamType={teamType}
              style={playerStyle}
              onPress={() => onPlayerPress(pos)}
            />
          ) : null;
        })}
      </View>
    </>
  );

  // Layout derecho: columna delantera (2,3,4) y columna trasera (1,6,5)
  const rightLayout = (
    <>
      <View style={[styles.column, { gap }]}>
        {[2, 3, 4].map(pos => {
          const p = getPlayerByPosition(pos);
          return p ? (
            <Player
              key={pos}
              number={p.number}
              position={pos}
              isServer={isServer(pos)}
              teamType={teamType}
              style={playerStyle}
              onPress={() => onPlayerPress(pos)}
            />
          ) : null;
        })}
      </View>
      <View style={[styles.column, { gap }]}>
        {[1, 6, 5].map(pos => {
          const p = getPlayerByPosition(pos);
          return p ? (
            <Player
              key={pos}
              number={p.number}
              position={pos}
              isServer={isServer(pos)}
              teamType={teamType}
              style={playerStyle}
              onPress={() => onPlayerPress(pos)}
            />
          ) : null;
        })}
      </View>
    </>
  );

  return (
    <View style={[styles.court, side === 'left' ? styles.awayCourt : styles.homeCourt, { padding }]}>
      {side === 'left' ? leftLayout : rightLayout}
    </View>
  );
};

const styles = StyleSheet.create({
  court: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  homeCourt: {
    backgroundColor: '#0b1220',
  },
  awayCourt: {
    backgroundColor: '#0b0f1a',
  },
  column: {
    flexDirection: 'column',
    justifyContent: 'space-around',
    alignItems: 'center',
    flex: 1,
  },
  row: {
    flexDirection: 'row',
    gap: 16,
    justifyContent: 'space-evenly',
    alignItems: 'center',
  },
});
