import { GameHeader } from '../components/GameHeader';
import { Court } from '../components/Court';
import { GameControls } from '../components/GameControls';
import { VictoryModal } from '../components/VictoryModal';
import { SetTransition } from '../components/SetTransition';
import { useVolleyballGame } from '../hooks/useVolleyballGame';
import { playerStyleFor, buttonStyleFor } from '../utils/colorUtils';
import './CourtPage.css';

interface Player {
  number: number;
  position: number;
}

interface CourtPageProps {
  homeTeam: string;
  awayTeam: string;
  sets: 3 | 5;
  points: 15 | 25;
  initialHomePlayers: Player[];
  initialAwayPlayers: Player[];
  homeColor?: string;
  awayColor?: string;
  startingLeftSide?: 'home' | 'away';
  startingServe?: 'home' | 'away';
}

function CourtPage({
  homeTeam,
  awayTeam,
  sets,
  points,
  initialHomePlayers,
  initialAwayPlayers,
  homeColor = '#10b981',
  awayColor = '#ef4444',
  startingLeftSide = 'away',
  startingServe = 'home',
}: CourtPageProps) {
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
    handlePlayerClick,
  } = useVolleyballGame({
    initialHomePlayers,
    initialAwayPlayers,
    sets,
    points,
    startingServe,
    homeTeam,
    awayTeam,
  });

  // Calcular qué equipo está en qué lado
  const swapSides = (currentSet % 2 === 0) !== manualSwap;
  const leftTeamKey: 'home' | 'away' = swapSides
    ? (startingLeftSide === 'away' ? 'home' : 'away')
    : startingLeftSide;
  const rightTeamKey: 'home' | 'away' = leftTeamKey === 'home' ? 'away' : 'home';

  // Helpers para obtener datos del equipo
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
    <div className="court-page">
      {/* Mensaje para rotar el dispositivo */}
      <div className="rotate-message">
        📱 Para una mejor visualización, por favor rota tu dispositivo horizontalmente
      </div>
      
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
        leftTeamKey={leftTeamKey}
        rightTeamKey={rightTeamKey}
      />

      <div className="court-container">
        <Court
          players={leftTeam.players}
          teamType={leftTeamKey}
          side="left"
          hasServe={leftTeam.hasServe}
          playerStyle={playerStyleFor(leftTeam.color)}
          onPlayerClick={(position) => handlePlayerClick(leftTeamKey, position)}
        />

        {/* Red/Net */}
        <div className="net">
          <div className="net-line"></div>
        </div>

        <Court
          players={rightTeam.players}
          teamType={rightTeamKey}
          side="right"
          hasServe={rightTeam.hasServe}
          playerStyle={playerStyleFor(rightTeam.color)}
          onPlayerClick={(position) => handlePlayerClick(rightTeamKey, position)}
        />
      </div>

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

      {showSetTransition && (
        <SetTransition
          winnerName={setWinnerName}
          currentSet={currentSet}
          homeSetsWon={homeSetsWon}
          awaySetsWon={awaySetsWon}
        />
      )}

      {gameOver && (
        <VictoryModal
          winner={matchWinner}
          homeTeam={homeTeam}
          awayTeam={awayTeam}
          homeSetsWon={homeSetsWon}
          awaySetsWon={awaySetsWon}
          homeColor={homeColor}
          awayColor={awayColor}
        />
      )}
    </div>
  );
}

export default CourtPage;
