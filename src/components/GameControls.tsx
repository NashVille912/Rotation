import React from 'react';

interface GameControlsProps {
  leftTeamKey: 'home' | 'away';
  leftTeamName: string;
  leftTeamStyle: React.CSSProperties;
  rightTeamKey: 'home' | 'away';
  rightTeamName: string;
  rightTeamStyle: React.CSSProperties;
  onLeftPoint: () => void;
  onRightPoint: () => void;
  onLeftRotate: () => void;
  onRightRotate: () => void;
  onCourtSwap: () => void;
}

export const GameControls: React.FC<GameControlsProps> = ({
  leftTeamKey,
  leftTeamName,
  leftTeamStyle,
  rightTeamKey,
  rightTeamName,
  rightTeamStyle,
  onLeftPoint,
  onRightPoint,
  onLeftRotate,
  onRightRotate,
  onCourtSwap,
}) => {
  return (
    <div className="controls">
      <button
        className={`rotate-btn ${leftTeamKey === 'home' ? 'home-btn' : 'away-btn'}`}
        style={leftTeamStyle}
        onClick={onLeftRotate}
        title={`Rotar ${leftTeamName}`}
      >
        ↻
      </button>
      
      <button
        className={`control-btn ${leftTeamKey === 'home' ? 'home-btn' : 'away-btn'} slide-animate`}
        style={leftTeamStyle}
        onClick={onLeftPoint}
        key={`left-${leftTeamKey}`}
      >
        Punto {leftTeamName}
      </button>
      
      <button
        className="swap-court-btn"
        onClick={onCourtSwap}
        title="Cambiar de cancha"
      >
        ⇄
      </button>
      
      <button
        className={`control-btn ${rightTeamKey === 'home' ? 'home-btn' : 'away-btn'} slide-animate`}
        style={rightTeamStyle}
        onClick={onRightPoint}
        key={`right-${rightTeamKey}`}
      >
        Punto {rightTeamName}
      </button>
      
      <button
        className={`rotate-btn ${rightTeamKey === 'home' ? 'home-btn' : 'away-btn'}`}
        style={rightTeamStyle}
        onClick={onRightRotate}
        title={`Rotar ${rightTeamName}`}
      >
        ↻
      </button>
    </div>
  );
};
