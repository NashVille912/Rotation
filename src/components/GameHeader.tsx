import React from 'react';

interface GameHeaderProps {
  leftTeamName: string;
  leftTeamColor: string;
  leftTeamScore: number;
  leftTeamSets: number;
  rightTeamName: string;
  rightTeamColor: string;
  rightTeamScore: number;
  rightTeamSets: number;
  currentSet: number;
  totalSets: 3 | 5;
  points: 15 | 25;
  leftTeamKey: string;
  rightTeamKey: string;
}

export const GameHeader: React.FC<GameHeaderProps> = ({
  leftTeamName,
  leftTeamColor,
  leftTeamScore,
  leftTeamSets,
  rightTeamName,
  rightTeamColor,
  rightTeamScore,
  rightTeamSets,
  currentSet,
  totalSets,
  points,
  leftTeamKey,
  rightTeamKey,
}) => {
  return (
    <div className="game-header">
      <div 
        className={`team-info slide-animate`} 
        key={`header-left-${leftTeamKey}`}
      >
        <h2 style={{ color: leftTeamColor }}>{leftTeamName}</h2>
        <div className="score">{leftTeamScore}</div>
        <div className="sets-won">Sets: {leftTeamSets}</div>
      </div>
      
      <div className="game-info">
        <div className="set-indicator">Set {currentSet} de {totalSets}</div>
        <p className="match-format">Best of {totalSets}</p>
        <p className="points-format">{points} puntos</p>
      </div>
      
      <div 
        className={`team-info slide-animate`} 
        key={`header-right-${rightTeamKey}`}
      >
        <h2 style={{ color: rightTeamColor }}>{rightTeamName}</h2>
        <div className="score">{rightTeamScore}</div>
        <div className="sets-won">Sets: {rightTeamSets}</div>
      </div>
    </div>
  );
};
