import React from 'react';
import { Card, Suit } from '../game/types';
import { SUIT_SYMBOLS } from '../game/deck';

interface CardViewProps {
  card?: Card;
  faceDown?: boolean;
  isPlayable?: boolean;
  isSelected?: boolean;
  isTrump?: boolean;
  isDimmed?: boolean;
  onClick?: () => void;
  size?: 'sm' | 'trick' | 'md' | 'lg';
  className?: string;
  fourColor?: boolean;
}

export const CardView: React.FC<CardViewProps> = ({
  card,
  faceDown = false,
  isPlayable = false,
  isSelected = false,
  isTrump = false,
  isDimmed = false,
  onClick,
  size = 'md',
  className = '',
  fourColor = true,
}) => {
  // Responsive Card Sizing Classes (all valid Tailwind tokens/arbitrary values)
  const sizeClasses = {
    sm: 'w-10 h-14 sm:w-12 sm:h-[68px] md:w-14 md:h-20 rounded-lg',
    trick: 'w-11 h-16 sm:w-16 sm:h-[92px] md:w-[76px] md:h-[110px] rounded-lg sm:rounded-xl',
    md: 'w-12 h-[68px] sm:w-[72px] sm:h-[104px] md:w-[84px] md:h-[124px] lg:w-24 lg:h-[140px] rounded-lg sm:rounded-xl',
    lg: 'w-20 h-28 sm:w-24 sm:h-36 md:w-28 md:h-[164px] rounded-xl sm:rounded-2xl',
  }[size];

  if (faceDown || !card) {
    // Card back with elegant casino pattern
    return (
      <div
        className={`${sizeClasses} bg-gradient-to-br from-indigo-900 via-blue-950 to-slate-950 border-2 border-amber-400/80 shadow-md flex items-center justify-center relative overflow-hidden select-none transition-transform duration-200 ${className}`}
      >
        <div className="absolute inset-1 border border-amber-400/50 rounded-md sm:rounded-lg flex items-center justify-center bg-blue-950/40">
          <div className="w-5 h-5 sm:w-7 sm:h-7 rounded-full border-2 border-amber-400/40 flex items-center justify-center rotate-45">
            <span className="text-amber-300 text-[10px] sm:text-sm font-serif">♠</span>
          </div>
        </div>
      </div>
    );
  }

  const { suit, rank } = card;
  const suitSymbol = SUIT_SYMBOLS[suit];

  // High contrast color logic (Four-color or standard two-color)
  const getSuitColor = (s: Suit, isFourColor: boolean): string => {
    if (isFourColor) {
      switch (s) {
        case 'spades':
          return 'text-slate-950';
        case 'hearts':
          return 'text-red-600';
        case 'clubs':
          return 'text-emerald-700';
        case 'diamonds':
          return 'text-blue-600';
      }
    }
    return s === 'hearts' || s === 'diamonds' ? 'text-red-600' : 'text-slate-950';
  };

  const suitColor = getSuitColor(suit, fourColor);

  const cornerRankClass =
    size === 'sm'
      ? 'text-[11px] sm:text-xs'
      : size === 'trick'
      ? 'text-xs sm:text-sm md:text-base'
      : size === 'md'
      ? 'text-xs sm:text-base md:text-lg lg:text-xl'
      : 'text-base sm:text-lg md:text-xl lg:text-2xl';

  const cornerSuitClass =
    size === 'sm'
      ? 'text-[9px] sm:text-[11px]'
      : size === 'trick'
      ? 'text-[10px] sm:text-xs md:text-sm'
      : size === 'md'
      ? 'text-[11px] sm:text-sm md:text-base'
      : 'text-sm sm:text-base md:text-lg';

  return (
    <div
      onClick={isPlayable ? onClick : undefined}
      role={isPlayable ? 'button' : undefined}
      aria-label={`${rank} of ${suit}`}
      className={`
        ${sizeClasses}
        ${isDimmed
          ? 'bg-gradient-to-b from-slate-300 via-slate-300 to-slate-400 border border-slate-500/80 brightness-75 saturate-50 cursor-not-allowed'
          : 'bg-gradient-to-b from-white via-white to-slate-50 border border-slate-300/90'
        }
        ${isTrump && !isDimmed ? 'ring-1 ring-amber-400/80' : ''}
        isolate shadow-md shadow-black/25 relative overflow-hidden select-none transition-all duration-200
        ${isPlayable ? 'cursor-pointer active:scale-95 hover:-translate-y-3 sm:hover:-translate-y-4 hover:scale-105 hover:shadow-2xl hover:z-20 ring-2 ring-amber-400 ring-offset-1 ring-offset-felt-900' : ''}
        ${isSelected ? '-translate-y-4 sm:-translate-y-5 ring-4 ring-gold-500 shadow-card-glow z-20' : ''}
        ${className}
      `}
    >
      {/* Top Left Corner: Pinned tightly to exposed left strip so Rank, Suit, and Trump ★ are NEVER covered */}
      <div
        className={`absolute top-0.5 left-0.5 sm:top-1.5 sm:left-1.5 flex flex-col items-center leading-none select-none pointer-events-none z-10 ${suitColor}`}
      >
        <span className={`font-black font-sans tracking-tighter leading-none ${cornerRankClass}`}>
          {rank}
        </span>
        <span className={`leading-none -mt-0.5 ${cornerSuitClass}`}>
          {suitSymbol}
        </span>
        {isTrump && (
          <span
            title="Trump Card"
            className="mt-0.5 w-3 h-3 sm:w-4 sm:h-4 rounded-full bg-amber-400 text-slate-950 flex items-center justify-center text-[8px] sm:text-[9px] font-black shadow border border-amber-600/50 leading-none"
          >
            ★
          </span>
        )}
      </div>

      {/* Center Suit Graphic / Royal Crest */}
      <div
        className={`absolute inset-0 flex items-center justify-center pointer-events-none select-none ${suitColor}`}
      >
        {rank === 'A' ? (
          <div className="flex flex-col items-center">
            <span className="text-xl sm:text-3xl md:text-5xl font-serif opacity-95">
              {suitSymbol}
            </span>
          </div>
        ) : rank === 'K' || rank === 'Q' || rank === 'J' ? (
          <div className="flex flex-col items-center justify-center px-1 sm:px-1.5 py-0.5 rounded-md sm:rounded-lg border border-current/25 bg-current/[0.04]">
            <span className="text-sm sm:text-xl md:text-3xl font-serif font-black leading-none">{rank}</span>
            <span className="text-[10px] sm:text-xs md:text-base leading-none opacity-90">{suitSymbol}</span>
          </div>
        ) : (
          <span className="text-lg sm:text-2xl md:text-4xl font-serif opacity-80">
            {suitSymbol}
          </span>
        )}
      </div>

      {/* Bottom Right Corner (Inverted): Pinned to bottom-right corner */}
      <div
        className={`absolute bottom-0.5 right-1 sm:bottom-1.5 sm:right-2 flex flex-col items-center leading-none select-none pointer-events-none rotate-180 ${suitColor}`}
      >
        <span className={`font-black font-sans tracking-tighter leading-none ${cornerRankClass}`}>
          {rank}
        </span>
        <span className={`leading-none -mt-0.5 ${cornerSuitClass}`}>
          {suitSymbol}
        </span>
      </div>
    </div>
  );
};
