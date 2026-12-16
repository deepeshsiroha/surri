import React from 'react';
import { Player, Suit } from '../game/types';
import { CardView } from './CardView';

interface PlayerSeatProps {
  player: Player;
  isCurrentTurn: boolean;
  isDealer: boolean;
  isDummyRevealed?: boolean;
  position: 'south' | 'west' | 'north' | 'east';
  chatBubble: string | null;
  trumpSuit?: Suit | null;
  fourColor?: boolean;
}

export const PlayerSeat: React.FC<PlayerSeatProps> = ({
  player,
  isCurrentTurn,
  isDealer,
  isDummyRevealed = false,
  position,
  chatBubble,
}) => {
  const isSouth = position === 'south';
  const isNorth = position === 'north';
  const isWest = position === 'west';
  const isEast = position === 'east';

  const bubblePosClass = isNorth
    ? 'top-full mt-2 left-1/2 -translate-x-1/2'
    : isWest
    ? '-top-11 left-0'
    : isEast
    ? '-top-11 right-0'
    : '-top-11 left-0 sm:left-1/2 sm:-translate-x-1/2';

  return (
    <div className="relative flex flex-col items-center">
      {/* Chat Speech Bubble (positioned inside felt bounds so it never clips) */}
      {chatBubble && (
        <div
          className={`absolute ${bubblePosClass} z-40 bg-slate-900/95 text-amber-300 text-[11px] sm:text-xs px-2.5 sm:px-3 py-1 rounded-full border border-amber-400 shadow-lg animate-bounce-short whitespace-nowrap pointer-events-none`}
        >
          {chatBubble}
        </div>
      )}

      {/* Player Profile & Stats Card */}
      <div
        className={`
          flex items-center gap-1.5 sm:gap-2 px-2 sm:px-3 py-1 sm:py-1.5 rounded-xl sm:rounded-2xl backdrop-blur-md transition-all duration-300
          ${isWest || isEast ? 'flex-col sm:flex-row text-center sm:text-left' : 'flex-row text-left'}
          ${isCurrentTurn
            ? 'bg-felt-900/95 ring-2 ring-gold-400 shadow-card-glow scale-105'
            : 'bg-black/65 border border-slate-700/80 shadow-md'
          }
        `}
      >
        {/* Avatar with Turn Ring */}
        <div className="relative shrink-0">
          <div
            className={`w-7 h-7 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-sm sm:text-xl font-bold bg-gradient-to-tr ${
              player.team === 'us'
                ? 'from-emerald-700 to-teal-500 text-white'
                : 'from-amber-700 to-rose-600 text-white'
            } border-2 ${isCurrentTurn ? 'border-gold-300' : 'border-slate-500'}`}
          >
            {player.avatar}
          </div>

          {/* Dealer Button Badge */}
          {isDealer && (
            <div
              title="Dealer (Dealing team tracks score toward 52)"
              className="absolute -bottom-1 -right-1 w-4 h-4 sm:w-5 sm:h-5 bg-gold-400 text-slate-950 font-black text-[9px] sm:text-[10px] rounded-full border border-white sm:border-2 flex items-center justify-center shadow"
            >
              D
            </div>
          )}
        </div>

        {/* Player Name and Stats */}
        <div className={`flex flex-col ${isWest || isEast ? 'items-center sm:items-start' : 'items-start'}`}>
          <div className="flex items-center gap-1">
            <span className="text-[11px] sm:text-sm font-semibold text-slate-100 leading-tight">
              {player.name}
            </span>
            <span
              className={`hidden sm:inline text-[10px] px-1 rounded ${
                player.team === 'us'
                  ? 'bg-emerald-900/80 text-emerald-300'
                  : 'bg-rose-900/80 text-rose-300'
              }`}
            >
              {player.team === 'us' ? 'US' : 'THEM'}
            </span>

            {/* Dummy Badge if North is Dummy */}
            {isNorth && isDummyRevealed && (
              <span className="text-[8px] sm:text-[9px] bg-amber-500 text-slate-950 font-bold px-1 rounded uppercase">
                Dummy
              </span>
            )}
          </div>

          <div className="flex items-center gap-1.5 text-[10px] sm:text-[11px] text-slate-300 leading-tight">
            <span>
              Bid:{' '}
              <strong className="text-gold-300">
                {player.currentBid === null
                  ? '-'
                  : player.currentBid === 'pass'
                  ? 'Pass'
                  : player.currentBid}
              </strong>
            </span>

            {/* Card count pill on mobile for West/East/North */}
            {!isSouth && (
              <span className="sm:hidden text-[9px] font-mono text-slate-300 bg-slate-800/90 px-1 rounded">
                {player.hand.length}🃏
              </span>
            )}

            {/* Match Score Display on desktop */}
            <span
              className={`hidden sm:inline font-mono text-[10px] px-1.5 py-0.5 rounded border font-bold ${
                player.team === 'us'
                  ? 'text-emerald-400 bg-emerald-950/60 border-emerald-500/40'
                  : 'text-rose-400 bg-rose-950/60 border-rose-500/40'
              }`}
            >
              {player.team === 'us' ? 'US' : 'THEM'} {player.score ?? 0}/52
            </span>
          </div>
        </div>
      </div>

      {/* Opponent Card Stack (West & East) - Desktop/Tablet */}
      {(isWest || isEast) && (
        <div className="hidden sm:flex mt-2 flex-col items-center">
          <div className="relative w-12 h-16 md:w-14 md:h-20 flex items-center justify-center">
            {player.hand.map((_, idx) => (
              <div
                key={idx}
                className="absolute inset-0 transition-transform"
                style={{
                  transform: `translateY(${idx * -1.2}px) rotate(${(idx - player.hand.length / 2) * 2}deg)`,
                }}
              >
                <CardView faceDown size="sm" />
              </div>
            ))}
          </div>
          <span className="text-[10px] text-slate-400 font-mono mt-1">
            {player.hand.length} cards
          </span>
        </div>
      )}

      {/* North Partner Display: Face-down cards only when Dummy is not revealed (Desktop/Tablet) */}
      {isNorth && !isDummyRevealed && (
        <div className="hidden sm:flex mt-2 flex-col items-center">
          <div className="flex items-center -space-x-7 md:-space-x-8">
            {player.hand.map((_, idx) => (
              <CardView key={idx} faceDown size="sm" />
            ))}
          </div>
          <span className="text-[10px] text-slate-400 font-mono mt-1">
            {player.hand.length} cards
          </span>
        </div>
      )}
    </div>
  );
};
