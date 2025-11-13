import { useState } from 'react';

export interface Player {
  number: number;
  position: number;
}

interface UseVolleyballGameProps {
  initialHomePlayers: Player[];
  initialAwayPlayers: Player[];
  sets: 3 | 5;
  points: 15 | 25;
  startingServe: 'home' | 'away';
  homeTeam: string;
  awayTeam: string;
}

export const useVolleyballGame = ({
  initialHomePlayers,
  initialAwayPlayers,
  sets,
  points,
  startingServe,
  homeTeam,
  awayTeam,
}: UseVolleyballGameProps) => {
  const [homePlayers, setHomePlayers] = useState<Player[]>(initialHomePlayers);
  const [awayPlayers, setAwayPlayers] = useState<Player[]>(initialAwayPlayers);
  const [homeScore, setHomeScore] = useState(0);
  const [awayScore, setAwayScore] = useState(0);
  const [homeHasServe, setHomeHasServe] = useState(startingServe === 'home');
  const [gameOver, setGameOver] = useState(false);
  const [matchWinner, setMatchWinner] = useState<string>('');
  const [manualSwap, setManualSwap] = useState(false);
  const [currentSet, setCurrentSet] = useState(1);
  const [homeSetsWon, setHomeSetsWon] = useState(0);
  const [awaySetsWon, setAwaySetsWon] = useState(0);
  const [showSetTransition, setShowSetTransition] = useState(false);
  const [setWinnerName, setSetWinnerName] = useState<string>('');

  const setsToWin = sets === 3 ? 2 : 3;

  // Rotar jugadores en sentido horario (volleyball rotation)
  const rotateTeam = (players: Player[]): Player[] => {
    return players.map(player => ({
      ...player,
      position: player.position === 1 ? 6 : player.position - 1,
    }));
  };

  const checkSetWinner = (newHomeScore: number, newAwayScore: number) => {
    const minPoints = points;
    const scoreDiff = Math.abs(newHomeScore - newAwayScore);

    if (newHomeScore >= minPoints && scoreDiff >= 2) {
      return 'home';
    } else if (newAwayScore >= minPoints && scoreDiff >= 2) {
      return 'away';
    }
    return null;
  };

  const checkMatchWinner = (newHomeSets: number, newAwaySets: number) => {
    if (newHomeSets >= setsToWin) {
      return homeTeam;
    } else if (newAwaySets >= setsToWin) {
      return awayTeam;
    }
    return null;
  };

  const handlePointScored = (scoringTeam: 'home' | 'away') => {
    if (gameOver) return;

    const teamHadServe = scoringTeam === 'home' ? homeHasServe : !homeHasServe;

    const newHomeScore = scoringTeam === 'home' ? homeScore + 1 : homeScore;
    const newAwayScore = scoringTeam === 'away' ? awayScore + 1 : awayScore;

    setHomeScore(newHomeScore);
    setAwayScore(newAwayScore);

    // Si el equipo que anotó NO tenía el saque, recupera el saque y rota
    if (!teamHadServe) {
      setHomeHasServe(scoringTeam === 'home');

      if (scoringTeam === 'home') {
        setHomePlayers(prev => rotateTeam(prev));
      } else {
        setAwayPlayers(prev => rotateTeam(prev));
      }
    }

    // Verificar si hay ganador del set
    const setWinner = checkSetWinner(newHomeScore, newAwayScore);
    if (setWinner) {
      const newHomeSets = setWinner === 'home' ? homeSetsWon + 1 : homeSetsWon;
      const newAwaySets = setWinner === 'away' ? awaySetsWon + 1 : awaySetsWon;

      const matchWinnerTeam = checkMatchWinner(newHomeSets, newAwaySets);
      if (matchWinnerTeam) {
        setHomeSetsWon(newHomeSets);
        setAwaySetsWon(newAwaySets);
        setTimeout(() => {
          setGameOver(true);
          setMatchWinner(matchWinnerTeam);
        }, 100);
      } else {
        const winnerTeam = setWinner === 'home' ? homeTeam : awayTeam;
        setSetWinnerName(winnerTeam);
        setShowSetTransition(true);
        setHomeSetsWon(newHomeSets);
        setAwaySetsWon(newAwaySets);

        setTimeout(() => {
          setShowSetTransition(false);
          setCurrentSet(prev => prev + 1);
          setHomeScore(0);
          setAwayScore(0);
          // El saque lo mantiene quien lo tenía
        }, 2000);
      }
    }
  };

  const handleCourtSwap = () => {
    setManualSwap(prev => !prev);
  };

  const handleManualRotation = (team: 'home' | 'away') => {
    if (team === 'home') {
      setHomePlayers(prev => rotateTeam(prev));
    } else {
      setAwayPlayers(prev => rotateTeam(prev));
    }
  };

  // En RN no usamos prompt/alert aquí; exponemos un setter controlado por la UI
  const setPlayerNumber = (team: 'home' | 'away', position: number, newNumber: number) => {
    if (Number.isNaN(newNumber) || newNumber <= 0 || newNumber > 99) return;
    if (team === 'home') {
      setHomePlayers(prev => prev.map(p => (p.position === position ? { ...p, number: newNumber } : p)));
    } else {
      setAwayPlayers(prev => prev.map(p => (p.position === position ? { ...p, number: newNumber } : p)));
    }
  };

  const resetGame = () => {
    setHomePlayers(initialHomePlayers);
    setAwayPlayers(initialAwayPlayers);
    setHomeScore(0);
    setAwayScore(0);
    setHomeHasServe(startingServe === 'home');
    setGameOver(false);
    setMatchWinner('');
    setManualSwap(false);
    setCurrentSet(1);
    setHomeSetsWon(0);
    setAwaySetsWon(0);
    setShowSetTransition(false);
    setSetWinnerName('');
  };

  return {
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
  };
};
