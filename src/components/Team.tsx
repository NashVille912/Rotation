import { useState } from 'react';
import './Team.css';

interface Player {
  number: number;
  position: number;
}

interface TeamProps {
  homeTeam: string;
  awayTeam: string;
  sets: 3 | 5;
  points: 15 | 25;
  onStartGame: (homePlayers: Player[], awayPlayers: Player[]) => void;
  homeColor?: string;
  awayColor?: string;
}

export const Team = ({ homeTeam, awayTeam, sets, points, onStartGame, homeColor = '#10b981', awayColor = '#ef4444' }: TeamProps) => {
  const [currentStep, setCurrentStep] = useState<'home' | 'away'>('home');
  
  const [homePlayers, setHomePlayers] = useState<Player[]>([
    { number: 1, position: 1 },
    { number: 2, position: 2 },
    { number: 3, position: 3 },
    { number: 4, position: 4 },
    { number: 5, position: 5 },
    { number: 6, position: 6 },
  ]);

  const [awayPlayers, setAwayPlayers] = useState<Player[]>([
    { number: 1, position: 1 },
    { number: 2, position: 2 },
    { number: 3, position: 3 },
    { number: 4, position: 4 },
    { number: 5, position: 5 },
    { number: 6, position: 6 },
  ]);

  const handleNumberChange = (position: number, value: string) => {
    const parsedNumber = parseInt(value) || 0;
    
    if (currentStep === 'home') {
      setHomePlayers(prev =>
        prev.map(p => p.position === position ? { ...p, number: parsedNumber } : p)
      );
    } else {
      setAwayPlayers(prev =>
        prev.map(p => p.position === position ? { ...p, number: parsedNumber } : p)
      );
    }
  };

  const getPlayerByPosition = (position: number) => {
    const players = currentStep === 'home' ? homePlayers : awayPlayers;
    return players.find(p => p.position === position);
  };

  const isStepComplete = () => {
    const players = currentStep === 'home' ? homePlayers : awayPlayers;
    return players.every(p => p.number > 0 && p.number <= 99);
  };

  const handleNext = () => {
    if (currentStep === 'home') {
      setCurrentStep('away');
    } else {
      onStartGame(homePlayers, awayPlayers);
    }
  };

  const handleBack = () => {
    if (currentStep === 'away') {
      setCurrentStep('home');
    }
  };

  const currentTeamName = currentStep === 'home' ? homeTeam : awayTeam;
  const currentTeamColor = currentStep === 'home' ? 'home' : 'away';
  const currentDynamicColor = currentStep === 'home' ? homeColor : awayColor;

  return (
    <div className="team-setup-container">
      <div className="team-setup-content">
        <h1>🏐 Configurar Jugadores</h1>

        <div className="team-setup-header">
          <h2 className={`team-name ${currentTeamColor}`} style={{ color: currentDynamicColor }}>
            {currentTeamName}
          </h2>
          <p className="team-instruction">
            Asigna el número de camiseta a cada jugador
          </p>
        </div>

        <div className="progress-indicator">
          <div className={`progress-step ${currentStep === 'home' ? 'active' : 'completed'}`}>
            <span className="step-number">1</span>
            <span className="step-label">{homeTeam}</span>
          </div>
          <div className="progress-line"></div>
          <div className={`progress-step ${currentStep === 'away' ? 'active' : ''}`}>
            <span className="step-number">2</span>
            <span className="step-label">{awayTeam}</span>
          </div>
        </div>

        <div className="court-visual">
          <div className="court-info">
            <p className="court-label">Vista de Cancha</p>
            <p className="court-subtitle">Asigna números según posición</p>
          </div>
          
          {/* Fila delantera (cerca de la red) */}
          <div className="court-section front">
            <div className="section-label"></div>
            <div className="court-row-players">
              {/* Posición 4 - Delantero Izquierda */}
              <div className="player-input-group">
                <label htmlFor={`player-4`} className="player-label">
                  P4 <span className="position-name">(Delantero Izq)</span>
                </label>
                <input
                  id={`player-4`}
                  type="number"
                  min="1"
                  max="99"
                  className={`player-number-input ${currentTeamColor}`}
                  placeholder="#"
                  value={getPlayerByPosition(4)?.number || ''}
                  onChange={(e) => handleNumberChange(4, e.target.value)}
                />
              </div>

              {/* Posición 3 - Delantero Centro */}
              <div className="player-input-group">
                <label htmlFor={`player-3`} className="player-label">
                  P3 <span className="position-name">(Delantero Centro)</span>
                </label>
                <input
                  id={`player-3`}
                  type="number"
                  min="1"
                  max="99"
                  className={`player-number-input ${currentTeamColor}`}
                  placeholder="#"
                  value={getPlayerByPosition(3)?.number || ''}
                  onChange={(e) => handleNumberChange(3, e.target.value)}
                />
              </div>

              {/* Posición 2 - Delantero Derecha */}
              <div className="player-input-group">
                <label htmlFor={`player-2`} className="player-label">
                  P2 <span className="position-name">(Delantero Der)</span>
                </label>
                <input
                  id={`player-2`}
                  type="number"
                  min="1"
                  max="99"
                  className={`player-number-input ${currentTeamColor}`}
                  placeholder="#"
                  value={getPlayerByPosition(2)?.number || ''}
                  onChange={(e) => handleNumberChange(2, e.target.value)}
                />
              </div>
            </div>
          </div>


          {/* Fila trasera (lejos de la red) */}
          <div className="court-section back">
            <div className="section-label"></div>
            <div className="court-row-players">
              {/* Posición 5 - Zaguero Izquierda */}
              <div className="player-input-group">
                <label htmlFor={`player-5`} className="player-label">
                  P5 <span className="position-name">(Zaguero Izq)</span>
                </label>
                <input
                  id={`player-5`}
                  type="number"
                  min="1"
                  max="99"
                  className={`player-number-input ${currentTeamColor}`}
                  placeholder="#"
                  value={getPlayerByPosition(5)?.number || ''}
                  onChange={(e) => handleNumberChange(5, e.target.value)}
                />
              </div>

              {/* Posición 6 - Zaguero Centro (Líbero típicamente) */}
              <div className="player-input-group">
                <label htmlFor={`player-6`} className="player-label">
                  P6 <span className="position-name">(Zaguero Centro)</span>
                </label>
                <input
                  id={`player-6`}
                  type="number"
                  min="1"
                  max="99"
                  className={`player-number-input ${currentTeamColor}`}
                  placeholder="#"
                  value={getPlayerByPosition(6)?.number || ''}
                  onChange={(e) => handleNumberChange(6, e.target.value)}
                />
              </div>

              {/* Posición 1 - Zaguero Derecha (Sacador) */}
              <div className="player-input-group">
                <label htmlFor={`player-1`} className="player-label">
                  P1 <span className="position-name">(Sacador) 🏐</span>
                </label>
                <input
                  id={`player-1`}
                  type="number"
                  min="1"
                  max="99"
                  className={`player-number-input ${currentTeamColor}`}
                  placeholder="#"
                  value={getPlayerByPosition(1)?.number || ''}
                  onChange={(e) => handleNumberChange(1, e.target.value)}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="game-config-summary">
          <p>📊 {sets} sets a {points} puntos</p>
        </div>

        <div className="team-setup-actions">
          {currentStep === 'away' && (
            <button className="action-btn secondary" onClick={handleBack}>
              ← Volver
            </button>
          )}
          <button
            className={`action-btn primary ${isStepComplete() ? 'enabled' : 'disabled'}`}
            onClick={handleNext}
            disabled={!isStepComplete()}
          >
            {currentStep === 'home' ? 'Continuar →' : 'Iniciar Partido 🏐'}
          </button>
        </div>
      </div>
    </div>
  );
};
