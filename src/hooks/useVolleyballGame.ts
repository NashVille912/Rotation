import { useState } from 'react';

interface Player {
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
      position: player.position === 1 ? 6 : player.position - 1
    }));
  };

  // Verificar si hay ganador del set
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

  // Verificar si hay ganador del partido
  const checkMatchWinner = (newHomeSets: number, newAwaySets: number) => {
    if (newHomeSets >= setsToWin) {
      return homeTeam;
    } else if (newAwaySets >= setsToWin) {
      return awayTeam;
    }
    return null;
  };

  // Manejar punto anotado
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
        // Victoria del partido - actualizar sets y mostrar modal inmediatamente
        setHomeSetsWon(newHomeSets);
        setAwaySetsWon(newAwaySets);
        setTimeout(() => {
          setGameOver(true);
          setMatchWinner(matchWinnerTeam);
        }, 100);
      } else {
        // Victoria del set - mostrar transición y continuar al siguiente set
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
          // El saque lo mantiene quien lo tenía o se puede alternar
        }, 2000);
      }
    }
  };

  // Manejar cambio manual de cancha
  const handleCourtSwap = () => {
    setManualSwap(prev => !prev);
  };

  // Manejar rotación manual de equipo
  const handleManualRotation = (team: 'home' | 'away') => {
    if (team === 'home') {
      setHomePlayers(prev => rotateTeam(prev));
    } else {
      setAwayPlayers(prev => rotateTeam(prev));
    }
  };

  // Manejar el click en un jugador para cambiar su número
  const handlePlayerClick = (team: 'home' | 'away', position: number) => {
    const players = team === 'home' ? homePlayers : awayPlayers;
    const currentPlayer = players.find(p => p.position === position);
    
    if (!currentPlayer) return;

    const newNumber = prompt(
      `Ingresa el nuevo número para el jugador en posición ${position}:`,
      currentPlayer.number.toString()
    );

    if (newNumber !== null && newNumber.trim() !== '') {
      const parsedNumber = parseInt(newNumber.trim());
      
      if (!isNaN(parsedNumber) && parsedNumber > 0 && parsedNumber <= 99) {
        if (team === 'home') {
          setHomePlayers(prev => 
            prev.map(p => p.position === position ? { ...p, number: parsedNumber } : p)
          );
        } else {
          setAwayPlayers(prev => 
            prev.map(p => p.position === position ? { ...p, number: parsedNumber } : p)
          );
        }
      } else {
        alert('Por favor ingresa un número válido entre 1 y 99');
      }
    }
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
    handlePlayerClick,
  };
};
