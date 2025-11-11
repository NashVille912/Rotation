import React from 'react';

interface PlayerProps {
  number: number;
  position: number;
  isServer: boolean;
  teamType: 'home' | 'away';
  style: React.CSSProperties;
  onClick: () => void;
}

export const Player: React.FC<PlayerProps> = ({
  number,
  position,
  isServer,
  teamType,
  style,
  onClick,
}) => {
  const playerClass = `player ${teamType === 'home' ? 'home-player' : 'away-player'}${isServer ? ' server' : ''}`;

  return (
    <div className="player-slot">
      <div
        className={playerClass}
        style={style}
        onClick={onClick}
        title="Click para cambiar número"
      >
        {number}
      </div>
      <span className="position-label">P{position}</span>
    </div>
  );
};
