import React from 'react';
import { Player } from './Player';

interface PlayerData {
  number: number;
  position: number;
}

interface CourtProps {
  players: PlayerData[];
  teamType: 'home' | 'away';
  side: 'left' | 'right';
  hasServe: boolean;
  playerStyle: React.CSSProperties;
  onPlayerClick: (position: number) => void;
}

export const Court: React.FC<CourtProps> = ({
  players,
  teamType,
  side,
  hasServe,
  playerStyle,
  onPlayerClick,
}) => {
  const getPlayerByPosition = (pos: number) => {
    return players.find(p => p.position === pos);
  };

  const isServer = (position: number) => {
    return position === 1 && hasServe;
  };

  // Layout para lado izquierdo: Trasera (P5, P6, P1) | Delantera (P4, P3, P2)
  const leftSideLayout = (
    <>
      <div className="court-row back-row">
        {[5, 6, 1].map(pos => {
          const player = getPlayerByPosition(pos);
          return player ? (
            <Player
              key={pos}
              number={player.number}
              position={pos}
              isServer={isServer(pos)}
              teamType={teamType}
              style={playerStyle}
              onClick={() => onPlayerClick(pos)}
            />
          ) : null;
        })}
      </div>
      <div className="court-row front-row">
        {[4, 3, 2].map(pos => {
          const player = getPlayerByPosition(pos);
          return player ? (
            <Player
              key={pos}
              number={player.number}
              position={pos}
              isServer={isServer(pos)}
              teamType={teamType}
              style={playerStyle}
              onClick={() => onPlayerClick(pos)}
            />
          ) : null;
        })}
      </div>
    </>
  );

  // Layout para lado derecho: Delantera (P2, P3, P4) | Trasera (P1, P6, P5)
  const rightSideLayout = (
    <>
      <div className="court-row front-row">
        {[2, 3, 4].map(pos => {
          const player = getPlayerByPosition(pos);
          return player ? (
            <Player
              key={pos}
              number={player.number}
              position={pos}
              isServer={isServer(pos)}
              teamType={teamType}
              style={playerStyle}
              onClick={() => onPlayerClick(pos)}
            />
          ) : null;
        })}
      </div>
      <div className="court-row back-row">
        {[1, 6, 5].map(pos => {
          const player = getPlayerByPosition(pos);
          return player ? (
            <Player
              key={pos}
              number={player.number}
              position={pos}
              isServer={isServer(pos)}
              teamType={teamType}
              style={playerStyle}
              onClick={() => onPlayerClick(pos)}
            />
          ) : null;
        })}
      </div>
    </>
  );

  return (
    <div className={`team-court ${side === 'left' ? 'away-court' : 'home-court'}`}>
      <div className="court-grid">
        {side === 'left' ? leftSideLayout : rightSideLayout}
      </div>
    </div>
  );
};
