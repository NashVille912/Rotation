import { StyleSheet, View, Text } from 'react-native';
import React, { useEffect, useState, useRef } from 'react';
import { useVolleyballGame, Player } from '@/hooks/useVolleyballGame';
import { GameHeader } from '@/components/rotation/GameHeader';
import { Court } from '@/components/rotation/Court';
import { GameControls } from '@/components/rotation/GameControls';
import { PlayerSetup } from '@/components/rotation/PlayerSetup';
import { PlayerEditModal } from '@/components/rotation/PlayerEditModal';
import { VictoryModal } from '@/components/rotation/VictoryModal';
import { SetTransition } from '@/components/rotation/SetTransition';
import { GameConfig } from '@/components/rotation/GameConfig';
import { playerStyleFor, buttonStyleFor } from '@/utils/colorUtils';
import { SafeAreaView } from 'react-native';

const initialPlayers = (): Player[] => [
  { number: 1, position: 1 },
  { number: 2, position: 2 },
  { number: 3, position: 3 },
  { number: 4, position: 4 },
  { number: 5, position: 5 },
  { number: 6, position: 6 },
];

type ViewType = 'welcome' | 'config' | 'players' | 'game';

export default function HomeScreen() {
  const [currentView, setCurrentView] = useState<ViewType>('welcome');
  
  // Game configuration state
  const [homeTeam, setHomeTeam] = useState('');
  const [awayTeam, setAwayTeam] = useState('');
  const [sets, setSets] = useState<3 | 5 | null>(null);
  const [points, setPoints] = useState<15 | 25 | null>(null);
  const [homeColor, setHomeColor] = useState('#10b981');
  const [awayColor, setAwayColor] = useState('#ef4444');
  const [startingLeftSide, setStartingLeftSide] = useState<'home' | 'away'>('away');
  const [startingServe, setStartingServe] = useState<'home' | 'away'>('home');
  const [homePlayersSetup, setHomePlayersSetup] = useState<Player[]>(initialPlayers());
  const [awayPlayersSetup, setAwayPlayersSetup] = useState<Player[]>(initialPlayers());

  useEffect(() => {
    const t = setTimeout(() => setCurrentView('config'), 5000);
    return () => clearTimeout(t);
  }, []);

  const handleContinueToPlayers = () => {
    if (homeTeam.trim() && awayTeam.trim() && sets && points) {
      setCurrentView('players');
    }
  };

  const handlePlayersComplete = (homeConfigured: Player[], awayConfigured: Player[]) => {
    setHomePlayersSetup(homeConfigured);
    setAwayPlayersSetup(awayConfigured);
    setCurrentView('game');
  };

  // Welcome screen
  if (currentView === 'welcome') {
    return (
      <View style={styles.welcomeContainer}>
        <Text style={styles.welcomeTitle}>🏐 Volleyball Rotation</Text>
        <Text style={styles.welcomeSubtitle}>Rote su dispositivo Horizontalmente</Text>
        <Text style={styles.welcomeHint}>📱 ↻</Text>
      </View>
    );
  }

  // Config screen
  if (currentView === 'config') {
    return (
      <SafeAreaView style={styles.safe}>
        <GameConfig
          homeTeam={homeTeam}
          awayTeam={awayTeam}
          homeColor={homeColor}
          awayColor={awayColor}
          sets={sets}
          points={points}
          startingLeftSide={startingLeftSide}
          startingServe={startingServe}
          onHomeTeamChange={setHomeTeam}
          onAwayTeamChange={setAwayTeam}
          onHomeColorChange={setHomeColor}
          onAwayColorChange={setAwayColor}
          onSetsChange={setSets}
          onPointsChange={setPoints}
          onStartingSideChange={setStartingLeftSide}
          onStartingServeChange={setStartingServe}
          onContinue={handleContinueToPlayers}
        />
      </SafeAreaView>
    );
  }

  if (currentView === 'players') {
    return (
      <SafeAreaView style={styles.safe}>
        <PlayerSetup
          homeTeam={homeTeam}
          awayTeam={awayTeam}
          homeColor={homeColor}
          awayColor={awayColor}
          onComplete={(h,a) => handlePlayersComplete(h as Player[], a as Player[])}
        />
      </SafeAreaView>
    );
  }

  // Game screen - only render if config is complete
  if (currentView === 'game' && sets && points) {
    return <GameScreen
      homeTeam={homeTeam}
      awayTeam={awayTeam}
      sets={sets}
      points={points}
      homeColor={homeColor}
      awayColor={awayColor}
      startingLeftSide={startingLeftSide}
      startingServe={startingServe}
      homePlayersSetup={homePlayersSetup}
      awayPlayersSetup={awayPlayersSetup}
      onNewMatch={() => {
        // Reiniciar flujo hacia Configuración
        setCurrentView('config');
        // Opcional: resetear algunos estados
        setHomePlayersSetup(initialPlayers());
        setAwayPlayersSetup(initialPlayers());
        // Si querés limpiar nombres/sets/puntos, descomenta:
        // setHomeTeam(''); setAwayTeam(''); setSets(null); setPoints(null);
        // setStartingLeftSide('away'); setStartingServe('home');
      }}
      onExit={() => setCurrentView('config')}
    />;
  }

  return null;
}

interface GameScreenProps {
  homeTeam: string;
  awayTeam: string;
  sets: 3 | 5;
  points: 15 | 25;
  homeColor: string;
  awayColor: string;
  startingLeftSide: 'home' | 'away';
  startingServe: 'home' | 'away';
  homePlayersSetup: Player[];
  awayPlayersSetup: Player[];
  onNewMatch: () => void;
  onExit: () => void;
}

function GameScreen({
  homeTeam,
  awayTeam,
  sets,
  points,
  homeColor,
  awayColor,
  startingLeftSide,
  startingServe,
  homePlayersSetup,
  awayPlayersSetup,
  onNewMatch,
  onExit,
}: GameScreenProps) {
  // Simple error boundary to avoid unhandled exceptions causing app reload/exit in Expo Go
  // If an error bubbles up, render a fallback instead of crashing
  const [fatalError, setFatalError] = useState<null | { message: string }>(null);
  React.useEffect(() => {
    const handler = (e: any) => {
      setFatalError({ message: e?.message || 'Unexpected error' });
      return true;
    };
    // Guard in RN global ErrorUtils if present
    // @ts-ignore
    if (typeof ErrorUtils?.setGlobalHandler === 'function') {
      // @ts-ignore
      ErrorUtils.setGlobalHandler(handler);
    }
  }, []);

  if (fatalError) {
    return (
      <SafeAreaView style={styles.safe}>
        <View style={[styles.container, { alignItems: 'center', justifyContent: 'center' }]}>
          <Text style={{ color: '#fca5a5', fontWeight: '800', fontSize: 18 }}>Se produjo un error</Text>
          <Text style={{ color: '#f8fafc', marginTop: 6 }}>{fatalError.message}</Text>
          <Text style={{ color: '#94a3b8', marginTop: 12 }}>Intentá reiniciar el partido desde el menú.</Text>
        </View>
      </SafeAreaView>
    );
  }
  const [editModal, setEditModal] = useState<{visible: boolean; team: 'home' | 'away' | null; position: number | null; color: string; current: number | null}>({
    visible: false,
    team: null,
    position: null,
    color: '#000000',
    current: null,
  });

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
    initialHomePlayers: homePlayersSetup,
    initialAwayPlayers: awayPlayersSetup,
    sets,
    points,
    startingServe,
    homeTeam,
    awayTeam,
  });

  // Timer logic: starts when user presses Iniciar and stops automatically when gameOver
  const timerRef = useRef<number | null>(null);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const wasRunningBeforeSetTransition = useRef(false);

  const startTimer = () => {
    if (isTimerRunning) return;
    setIsTimerRunning(true);
    timerRef.current = setInterval(() => setElapsedSeconds(s => s + 1), 1000) as unknown as number;
  };

  const stopTimer = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current as unknown as number);
      timerRef.current = null;
    }
    setIsTimerRunning(false);
  };

  const toggleTimer = () => {
    if (isTimerRunning) {
      // pause
      if (timerRef.current) {
        clearInterval(timerRef.current as unknown as number);
        timerRef.current = null;
      }
      setIsTimerRunning(false);
    } else {
      // start or resume
      setIsTimerRunning(true);
      timerRef.current = setInterval(() => setElapsedSeconds(s => s + 1), 1000) as unknown as number;
    }
  };

  React.useEffect(() => {
    if (gameOver) {
      stopTimer();
    }
  }, [gameOver]);

  // Pause when a set finishes (showSetTransition true). When transition ends, resume
  // only if the timer was running before the transition (so we don't override a manual pause).
  React.useEffect(() => {
    if (showSetTransition) {
      // entering transition -> pause and remember previous state
      wasRunningBeforeSetTransition.current = isTimerRunning;
      if (isTimerRunning) stopTimer();
    } else {
      // leaving transition -> new set started
      // Do NOT auto-resume the timer. Leave it paused so the user can manually resume.
      wasRunningBeforeSetTransition.current = false;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [showSetTransition]);

  React.useEffect(() => {
    return () => stopTimer();
  }, []);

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
        {/* Header arriba */}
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
          onToggleTimer={toggleTimer}
          isTimerRunning={isTimerRunning}
          onExit={() => onExit()}
          elapsedSeconds={elapsedSeconds}
        />

        {/* Canchas en el centro */}
        <View style={styles.courtsWrapper}>
          <Court
            players={leftTeam.players}
            teamType={leftTeamKey}
            side="left"
            hasServe={leftTeam.hasServe}
            playerStyle={playerStyleFor(leftTeam.color)}
            onPlayerPress={(pos) => {
              setEditModal({ visible: true, team: leftTeamKey, position: pos, color: leftTeam.color, current: leftTeam.players.find(p=>p.position===pos)?.number || null });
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
              setEditModal({ visible: true, team: rightTeamKey, position: pos, color: rightTeam.color, current: rightTeam.players.find(p=>p.position===pos)?.number || null });
            }}
          />
        </View>

        {/* Controles abajo */}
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

        <PlayerEditModal
          visible={editModal.visible}
          team={(editModal.team || 'home')}
          position={editModal.position}
          currentNumber={editModal.current}
          teamColor={editModal.color}
          onClose={() => setEditModal(prev => ({ ...prev, visible: false }))}
          onSave={(newNum) => {
            if (editModal.team && editModal.position) {
              setPlayerNumber(editModal.team, editModal.position, newNum);
            }
            setEditModal(prev => ({ ...prev, visible: false }));
          }}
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
          onNewMatch={onNewMatch}
          totalTimeSeconds={elapsedSeconds}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  welcomeContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#0f172a',
    padding: 24,
    gap: 12,
    margin: 5,
  },
  welcomeTitle: {
    color: '#f1f5f9',
    fontSize: 28,
    fontWeight: '800',
    textAlign: 'center',
  },
  welcomeSubtitle: {
    color: '#94a3b8',
    fontSize: 16,
    fontWeight: '600',
  },
  welcomeHint: {
    color: '#64748b',
    fontSize: 13,
  },
  safe: { 
    flex: 1, 
    backgroundColor: '#020617',
    margin: 5,
    paddingVertical: 20,
    paddingHorizontal: 30,
  },
  container: { 
    flex: 1,
    flexDirection: 'column',
  },
  courtsWrapper: {
    flex: 1,
    flexDirection: 'row',
    paddingHorizontal: 4,
    paddingVertical: 2,
  },
  net: {
    width: 3,
    backgroundColor: '#e2e8f0',
    marginHorizontal: 3,
    shadowColor: '#fff',
    shadowOpacity: 0.3,
    shadowRadius: 3,
    elevation: 2,
  },
});
