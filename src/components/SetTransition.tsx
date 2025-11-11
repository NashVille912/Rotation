import React from 'react';
import './SetTransition.css';

interface SetTransitionProps {
  winnerName: string;
  currentSet: number;
  homeSetsWon: number;
  awaySetsWon: number;
}

export const SetTransition: React.FC<SetTransitionProps> = ({
  winnerName,
  currentSet,
  homeSetsWon,
  awaySetsWon,
}) => {
  return (
    <div className="set-transition-overlay">
      <div className="set-transition-content">
        <h2 className="set-winner-title">🏐 ¡Set Ganado!</h2>
        <h3 className="set-winner-name">{winnerName}</h3>
        <div className="set-score">
          <span className="sets-display">{homeSetsWon} - {awaySetsWon}</span>
        </div>
        <p className="next-set-text">Preparando Set {currentSet + 1}...</p>
      </div>
    </div>
  );
};
