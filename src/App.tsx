import { useState } from 'react'
import './App.css'
import CourtPage from './pages/CourtPage'
import { Team } from './components/Team'

interface Player {
  number: number;
  position: number;
}

interface GameConfig {
  sets: 3 | 5 | null;
  points: 15 | 25 | null;
  homeTeam: string;
  awayTeam: string;
  homeColor?: string;
  awayColor?: string;
  startingLeftSide?: 'home' | 'away';
  startingServe?: 'home' | 'away';
}

function App() {
  const [currentView, setCurrentView] = useState<'config' | 'team' | 'game'>('config');
  const [gameConfig, setGameConfig] = useState<GameConfig>({
    sets: null,
    points: null,
    homeTeam: '',
    awayTeam: '',
    homeColor: '#10b981', // default green
    awayColor: '#ef4444', // default red
    startingLeftSide: 'away', // default: away en izquierda
    startingServe: 'home', // default: home con el saque
  });
  const [homePlayers, setHomePlayers] = useState<Player[]>([]);
  const [awayPlayers, setAwayPlayers] = useState<Player[]>([]);

  const handleSetSelection = (sets: 3 | 5) => {
    setGameConfig(prev => ({ ...prev, sets }));
  };

  const handlePointsSelection = (points: 15 | 25) => {
    setGameConfig(prev => ({ ...prev, points }));
  };

  const handleTeamNameChange = (team: 'home' | 'away', name: string) => {
    if (team === 'home') {
      setGameConfig(prev => ({ ...prev, homeTeam: name }));
    } else {
      setGameConfig(prev => ({ ...prev, awayTeam: name }));
    }
  };

  const handleTeamColorChange = (team: 'home' | 'away', color: string) => {
    if (team === 'home') {
      setGameConfig(prev => ({ ...prev, homeColor: color }));
    } else {
      setGameConfig(prev => ({ ...prev, awayColor: color }));
    }
  };

  const handleStartingSideChange = (side: 'home' | 'away') => {
    setGameConfig(prev => ({ ...prev, startingLeftSide: side }));
  };

  const handleStartingServeChange = (team: 'home' | 'away') => {
    setGameConfig(prev => ({ ...prev, startingServe: team }));
  };

  const handleContinueToTeamSetup = () => {
    if (gameConfig.sets && gameConfig.points && gameConfig.homeTeam.trim() && gameConfig.awayTeam.trim()) {
      setCurrentView('team');
    }
  };

  const handleStartGame = (homePlayersList: Player[], awayPlayersList: Player[]) => {
    setHomePlayers(homePlayersList);
    setAwayPlayers(awayPlayersList);
    setCurrentView('game');
  };

  const isConfigComplete = 
    gameConfig.sets !== null && 
    gameConfig.points !== null &&
    gameConfig.homeTeam.trim() !== '' &&
    gameConfig.awayTeam.trim() !== '' &&
    gameConfig.startingLeftSide !== undefined &&
    gameConfig.startingServe !== undefined;

  // Si el juego ha comenzado, mostrar la cancha
  if (currentView === 'game' && gameConfig.sets && gameConfig.points) {
    return (
      <CourtPage
        homeTeam={gameConfig.homeTeam}
        awayTeam={gameConfig.awayTeam}
        sets={gameConfig.sets}
        points={gameConfig.points}
        initialHomePlayers={homePlayers}
        initialAwayPlayers={awayPlayers}
        homeColor={gameConfig.homeColor || '#10b981'}
        awayColor={gameConfig.awayColor || '#ef4444'}
        startingLeftSide={gameConfig.startingLeftSide || 'away'}
        startingServe={gameConfig.startingServe || 'home'}
      />
    );
  }

  // Si estamos en configuración de equipos, mostrar Team (solo para configuración inicial)
  if (currentView === 'team' && gameConfig.sets && gameConfig.points) {
    return (
      <Team
        homeTeam={gameConfig.homeTeam}
        awayTeam={gameConfig.awayTeam}
        sets={gameConfig.sets}
        points={gameConfig.points}
        onStartGame={handleStartGame}
        homeColor={gameConfig.homeColor || '#10b981'}
        awayColor={gameConfig.awayColor || '#ef4444'}
      />
    );
  }

  // Mostrar pantalla de configuración
  return (
    <div className="app-container">
      <div className="welcome-container">
        <h1>🏐 Volleyball 🏐</h1>
        {/* <p className="subtitle">Configura tu partido</p> */}

        <div className="config-section">
          <h2>Nombres de los Equipos</h2>
          <div className="team-inputs">
            <div className="input-group">
              <label htmlFor="homeTeam">Nombre Equipo Local</label>
              <input
                id="homeTeam"
                type="text"
                className="team-input"
                placeholder="Ej: Tigres"
                value={gameConfig.homeTeam}
                onChange={(e) => handleTeamNameChange('home', e.target.value)}
                maxLength={20}
              />
              <div className="color-picker-row">
                <span className="color-label">Color</span>
                {/* <button
                  type="button"
                  className="color-preview"
                  style={{ backgroundColor: gameConfig.homeColor || '#10b981' }}
                  title="Elegir color"
                  onClick={(e) => {
                    const input = (e.currentTarget.nextSibling as HTMLInputElement);
                    input?.click();
                  }}
                /> */}
                <input
                  type="color"
                  className="hidden-color-input"
                  value={gameConfig.homeColor || '#10b981'}
                  onChange={(e) => handleTeamColorChange('home', e.target.value)}
                />
              </div>
            </div>
            <div className="input-group">
              <label htmlFor="awayTeam">Nombre Equipo Visitante</label>
              <input
                id="awayTeam"
                type="text"
                className="team-input"
                placeholder="Ej: Leones"
                value={gameConfig.awayTeam}
                onChange={(e) => handleTeamNameChange('away', e.target.value)}
                maxLength={20}
              />
              <div className="color-picker-row">
                <span className="color-label">Color</span>
                {/* <button
                  type="button"
                  className="color-preview"
                  style={{ backgroundColor: gameConfig.awayColor || '#ef4444' }}
                  title="Elegir color"
                  onClick={(e) => {
                    const input = (e.currentTarget.nextSibling as HTMLInputElement);
                    input?.click();
                  }}
                /> */}
                <input
                  type="color"
                  className="hidden-color-input"
                  value={gameConfig.awayColor || '#ef4444'}
                  onChange={(e) => handleTeamColorChange('away', e.target.value)}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="config-section">
          <h2>Cantidad de Sets</h2>
          <div className="button-group">
            <button
              className={`config-button ${gameConfig.sets === 3 ? 'selected' : ''}`}
              onClick={() => handleSetSelection(3)}
            >
              3 Sets
            </button>
            <button
              className={`config-button ${gameConfig.sets === 5 ? 'selected' : ''}`}
              onClick={() => handleSetSelection(5)}
            >
              5 Sets
            </button>
          </div>
        </div>

        <div className="config-section">
          <h2>Puntos por Set</h2>
          <div className="button-group">
            <button
              className={`config-button ${gameConfig.points === 15 ? 'selected' : ''}`}
              onClick={() => handlePointsSelection(15)}
            >
              15 Puntos
            </button>
            <button
              className={`config-button ${gameConfig.points === 25 ? 'selected' : ''}`}
              onClick={() => handlePointsSelection(25)}
            >
              25 Puntos
            </button>
          </div>
        </div>

        <div className="config-section">
          <h2>Posición Inicial (Lado Izquierdo)</h2>
          <div className="button-group">
            <button
              className={`config-button ${gameConfig.startingLeftSide === 'away' ? 'selected' : ''}`}
              onClick={() => handleStartingSideChange('away')}
              style={{ borderColor: gameConfig.awayColor }}
            >
              {gameConfig.awayTeam || 'Visitante'}
            </button>
            <button
              className={`config-button ${gameConfig.startingLeftSide === 'home' ? 'selected' : ''}`}
              onClick={() => handleStartingSideChange('home')}
              style={{ borderColor: gameConfig.homeColor }}
            >
              {gameConfig.homeTeam || 'Local'}
            </button>
          </div>
        </div>

        <div className="config-section">
          <h2>Saque Inicial</h2>
          <div className="button-group">
            <button
              className={`config-button ${gameConfig.startingServe === 'away' ? 'selected' : ''}`}
              onClick={() => handleStartingServeChange('away')}
              style={{ borderColor: gameConfig.awayColor }}
            >
              {gameConfig.awayTeam || 'Visitante'}
            </button>
            <button
              className={`config-button ${gameConfig.startingServe === 'home' ? 'selected' : ''}`}
              onClick={() => handleStartingServeChange('home')}
              style={{ borderColor: gameConfig.homeColor }}
            >
              {gameConfig.homeTeam || 'Local'}
            </button>
          </div>
        </div>

        <button
          className={`start-button ${isConfigComplete ? 'enabled' : 'disabled'}`}
          onClick={handleContinueToTeamSetup}
          disabled={!isConfigComplete}
        >
          Continuar
        </button>

        {isConfigComplete && (
          <div className="config-summary">
            <p>
              ✓ <span style={{ color: gameConfig.homeColor }}>■</span> {gameConfig.homeTeam} vs {gameConfig.awayTeam} <span style={{ color: gameConfig.awayColor }}>■</span>
            </p>
            <p>✓ {gameConfig.sets} sets a {gameConfig.points} puntos</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App
