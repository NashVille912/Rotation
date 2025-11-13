import React, { useMemo, useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import { useVolleyballGame, Player } from '@/hooks/useVolleyballGame';
import { GameHeader } from '@/components/rotation/GameHeader';
import { Court } from '@/components/rotation/Court';
import { GameControls } from '@/components/rotation/GameControls';
import { VictoryModal } from '@/components/rotation/VictoryModal';
import { SetTransition } from '@/components/rotation/SetTransition';
import { playerStyleFor, buttonStyleFor } from '@/utils/colorUtils';

const initialPlayers = (): Player[] => [
  { number: 1, position: 1 },
  { number: 2, position: 2 },
  { number: 3, position: 3 },
  { number: 4, position: 4 },
  { number: 5, position: 5 },
  { number: 6, position: 6 },
];

export default function RotationScreen() {
  const homeTeam = 'Local';
  const awayTeam = 'Visita';
  const sets: 3 | 5 = 3;
  const points: 15 | 25 = 25;
  const homeColor = '#10b981';
  const awayColor = '#ef4444';
  const startingLeftSide: 'home' | 'away' = 'away';
  const startingServe: 'home' | 'away' = 'home';

  const {
    homePlayers,
    awayPlayers,
    homeScore,
    awayScore,
    homeHasServe,
    gameOver,
    matchWinner,
    manualSwap,
    currentSet,
    homeSetsWon,
    awaySetsWon,
    showSetTransition,
    setWinnerName,
    handlePointScored,
    handleCourtSwap,
    handleManualRotation,
    setPlayerNumber,
    resetGame,
  } = useVolleyballGame({
    initialHomePlayers: initialPlayers(),
    initialAwayPlayers: initialPlayers(),
    sets,
    points,
    startingServe,
    homeTeam,
    awayTeam,
  });

  // Calcular sides similar a CourtPage web
  const swapSides = (currentSet % 2 === 0) !== manualSwap;
  const leftTeamKey: 'home' | 'away' = swapSides
    ? (startingLeftSide === 'away' ? 'home' : 'away')
    : startingLeftSide;
  const rightTeamKey: 'home' | 'away' = leftTeamKey === 'home' ? 'away' : 'home';

  const getTeamData = (team: 'home' | 'away') => ({
    name: team === 'home' ? homeTeam : awayTeam,
    color: team === 'home' ? homeColor : awayColor,
    players: team === 'home' ? homePlayers : awayPlayers,
    score: team === 'home' ? homeScore : awayScore,
    sets: team === 'home' ? homeSetsWon : awaySetsWon,
    hasServe: team === 'home' ? homeHasServe : !homeHasServe,
  });

  const leftTeam = getTeamData(leftTeamKey);
  const rightTeam = getTeamData(rightTeamKey);

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <GameHeader
          leftTeamName={leftTeam.name}
          leftTeamColor={leftTeam.color}
          leftTeamScore={leftTeam.score}
          leftTeamSets={leftTeam.sets}
          rightTeamName={rightTeam.name}
          rightTeamColor={rightTeam.color}
          rightTeamScore={rightTeam.score}
          rightTeamSets={rightTeam.sets}
          currentSet={currentSet}
          totalSets={sets}
          points={points}
        />

        <View style={styles.courtsWrapper}>
          <Court
            players={leftTeam.players}
            teamType={leftTeamKey}
            side="left"
            hasServe={leftTeam.hasServe}
            playerStyle={playerStyleFor(leftTeam.color)}
            onPlayerPress={(pos) => {
              // Placeholder: lógica para cambiar número (UI futura)
              // setPlayerNumber(leftTeamKey, pos, nuevoNumero)
            }}
          />

          <View style={styles.net} />

          <Court
            players={rightTeam.players}
            teamType={rightTeamKey}
            side="right"
            hasServe={rightTeam.hasServe}
            playerStyle={playerStyleFor(rightTeam.color)}
            onPlayerPress={(pos) => {
              // Placeholder
            }}
          />
        </View>

        <GameControls
          leftTeamKey={leftTeamKey}
          leftTeamName={leftTeam.name}
          leftTeamStyle={buttonStyleFor(leftTeam.color)}
          rightTeamKey={rightTeamKey}
          rightTeamName={rightTeam.name}
          rightTeamStyle={buttonStyleFor(rightTeam.color)}
          onLeftPoint={() => handlePointScored(leftTeamKey)}
          onRightPoint={() => handlePointScored(rightTeamKey)}
          onLeftRotate={() => handleManualRotation(leftTeamKey)}
          onRightRotate={() => handleManualRotation(rightTeamKey)}
          onCourtSwap={handleCourtSwap}
        />

        <SetTransition
          visible={showSetTransition}
          winnerName={setWinnerName}
          currentSet={currentSet}
          homeSetsWon={homeSetsWon}
          awaySetsWon={awaySetsWon}
        />
        <VictoryModal
          visible={gameOver}
          winner={matchWinner}
          homeTeam={homeTeam}
          awayTeam={awayTeam}
          homeSetsWon={homeSetsWon}
          awaySetsWon={awaySetsWon}
          homeColor={homeColor}
          awayColor={awayColor}
          onRestart={resetGame}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#020617' },
  container: { flex: 1 },
  courtsWrapper: {
    flex: 1,
    flexDirection: 'row',
    padding: 8,
    gap: 4,
  },
  net: {
    width: 4,
    backgroundColor: '#334155',
    borderRadius: 2,
    marginHorizontal: 4,
  },
});
