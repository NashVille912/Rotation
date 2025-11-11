import React from 'react';

interface VictoryModalProps {
  winner: string;
  homeTeam: string;
  awayTeam: string;
  homeSetsWon: number;
  awaySetsWon: number;
  homeColor: string;
  awayColor: string;
}

export const VictoryModal: React.FC<VictoryModalProps> = ({
  winner,
  homeTeam,
  awayTeam,
  homeSetsWon,
  awaySetsWon,
  homeColor,
  awayColor,
}) => {
  return (
    <div className="victory-modal">
      <div className="victory-content">
        <h1 className="victory-title">🏆 ¡Partido Finalizado! 🏆</h1>
        <h2 className="winner-name">{winner}</h2>
        <p className="victory-subtitle">¡Ganador del Partido!</p>
        <div className="final-score">
          <div className="final-team">
            <span className="team-name-final away" style={{ color: awayColor }}>
              {awayTeam}
            </span>
            <span className="sets-final">{awaySetsWon} sets</span>
          </div>
          <span className="vs">-</span>
          <div className="final-team">
            <span className="team-name-final home" style={{ color: homeColor }}>
              {homeTeam}
            </span>
            <span className="sets-final">{homeSetsWon} sets</span>
          </div>
        </div>
        <button className="restart-btn" onClick={() => window.location.reload()}>
          Nuevo Partido
        </button>
      </div>
    </div>
  );
};
