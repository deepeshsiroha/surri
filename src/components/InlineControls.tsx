import React from 'react';
import { GamePhase, PlayerId, Suit } from '../game/types';
import { SUIT_SYMBOLS } from '../game/deck';
import { Gavel, Crown, Flame } from 'lucide-react';
import { getAvailableBids, getNextPlayer, SURRI_BIDS } from '../game/rules';

interface InlineControlsProps {
  phase: GamePhase;
  currentTurn: PlayerId;
  dealer: PlayerId;
  highestBid: number;
  highestBidder: PlayerId | null;
  biddingHistoryLength: number;
  contractBid?: number;
  trumpSuit?: Suit | null;
  fourColor?: boolean;
  onPlaceBid: (bid: number) => void;
  onPass: () => void;
  onSelectTrump: (suit: Suit) => void;
  onSurriDecision?: (upgradeToSurri: boolean) => void;
}

export const InlineControls: React.FC<InlineControlsProps> = ({
  phase,
  currentTurn,
  dealer,
  highestBid,
  highestBidder,
  biddingHistoryLength,
  contractBid = highestBid,
  trumpSuit = null,
  fourColor = true,
  onPlaceBid,
  onPass,
  onSelectTrump,
  onSurriDecision,
}) => {
  // Only show when it's South's turn to make a decision
  const isSouthTurn = currentTurn === 'south';

  if (phase === 'BIDDING' && isSouthTurn) {
    const openingBidder = getNextPlayer(dealer);
    const isOpeningBidder = currentTurn === openingBidder && biddingHistoryLength === 0;
    const availableBids = getAvailableBids('south', dealer, highestBid, biddingHistoryLength);
    const bids = SURRI_BIDS;

    return (
      <div className="bg-slate-950/92 backdrop-blur-md border border-gold-500/70 rounded-2xl p-2.5 sm:p-3 shadow-2xl animate-fade-in flex flex-col items-center gap-2 max-w-lg mx-auto">
        <div className="flex items-center justify-between w-full text-[11px] sm:text-xs px-1 gap-2 flex-wrap">
          <div className="flex items-center gap-1.5 text-gold-300 font-semibold">
            <Gavel className="w-3.5 h-3.5 text-gold-400" />
            <span>Your Call:</span>
          </div>

          <div className="text-[11px] text-slate-300">
            {highestBid > 0 ? (
              <span>
                High Bid: <strong className="text-gold-300">{highestBid}</strong> by{' '}
                <strong
                  className={
                    highestBidder === 'south' || highestBidder === 'north'
                      ? 'text-emerald-400'
                      : 'text-rose-400'
                  }
                >
                  {highestBidder === 'south' || highestBidder === 'north'
                    ? 'Team US'
                    : 'Team THEM'}
                </strong>
              </span>
            ) : isOpeningBidder ? (
              <span className="text-emerald-400 font-semibold">
                Opening Bid: 8, 10, 11, 12, or 13
              </span>
            ) : (
              <span className="text-amber-300 font-medium">
                Must call 10+ (Only opening bidder can call 8)
              </span>
            )}
          </div>
        </div>

        {/* 1-Tap Horizontal Bidding Buttons: 8, 10, 11, 12, 13, Pass */}
        <div className="flex items-start gap-1.5 w-full">
          {bids.map((bid) => {
            const isSelectable = availableBids.includes(bid);
            const is13 = bid === 13;
            const is8 = bid === 8;
            const is8Blocked = is8 && !isSelectable && highestBid === 0;

            return (
              <div key={bid} className="flex-1 flex flex-col items-center">
                <button
                  disabled={!isSelectable}
                  onClick={() => onPlaceBid(bid)}
                  title={
                    is8Blocked
                      ? 'Only the opening bidder (next to dealer) can call 8'
                      : isSelectable
                      ? `Bid ${bid}`
                      : `Must bid higher than ${highestBid}`
                  }
                  className={`
                    w-full min-h-[40px] py-2 px-1 rounded-xl font-bold text-xs sm:text-sm transition-all flex items-center justify-center gap-0.5 active:scale-95
                    ${isSelectable
                      ? is13
                        ? 'bg-gradient-to-r from-amber-600 via-rose-600 to-amber-600 text-white hover:scale-105 shadow-card-glow ring-1 ring-gold-300 animate-pulse'
                        : 'bg-slate-900 hover:bg-felt-800 text-gold-300 hover:text-white border border-gold-500/50 hover:border-gold-300 shadow'
                      : 'bg-slate-900/40 text-slate-600 border border-slate-800/80 cursor-not-allowed opacity-40'
                    }
                  `}
                >
                  <span>{bid}</span>
                  {is13 && <Flame className="w-3 h-3 sm:w-3.5 sm:h-3.5 fill-gold-400 text-gold-400" />}
                </button>
                {is8Blocked && (
                  <span className="text-[8px] sm:text-[9px] text-amber-500/80 font-medium mt-0.5 leading-none text-center">
                    Open only
                  </span>
                )}
              </div>
            );
          })}

          {/* Pass Button */}
          <div className="flex-1 flex flex-col items-center">
            <button
              onClick={onPass}
              className="w-full min-h-[40px] py-2 px-2 rounded-xl font-bold text-xs sm:text-sm transition-all shadow bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 hover:border-slate-500 active:scale-95"
            >
              Pass
            </button>
          </div>
        </div>

        <div className="text-[10px] text-slate-400 text-center leading-snug">
          💡 Bids 10+ reveal partner&apos;s Dummy after Trump. Win &lt;13 &amp; you may turn it into Surri (13)!
        </div>
      </div>
    );
  }

  if (phase === 'TRUMP_SELECTION') {
    const suits: { suit: Suit; label: string; color: string }[] = [
      { suit: 'spades', label: 'Spades', color: 'text-slate-100' },
      { suit: 'hearts', label: 'Hearts', color: 'text-red-500' },
      { suit: 'diamonds', label: 'Diamonds', color: fourColor ? 'text-blue-400' : 'text-red-500' },
      { suit: 'clubs', label: 'Clubs', color: fourColor ? 'text-emerald-400' : 'text-slate-100' },
    ];

    return (
      <div className="bg-slate-950/92 backdrop-blur-md border border-gold-500/70 rounded-2xl p-2.5 sm:p-3 shadow-2xl animate-fade-in flex flex-col items-center gap-2 max-w-lg mx-auto">
        <div className="flex items-center gap-1.5 text-xs text-gold-300 font-semibold">
          <Crown className="w-4 h-4 text-gold-400" />
          <span>You won the bid! Choose Trump Suit (हुक्म):</span>
        </div>

        {/* 1-Tap Suit Selector */}
        <div className="flex items-center gap-2 w-full">
          {suits.map(({ suit, label, color }) => (
            <button
              key={suit}
              onClick={() => onSelectTrump(suit)}
              className="flex-1 min-h-[54px] py-2 px-2 rounded-xl bg-slate-900 hover:bg-felt-800 border-2 border-slate-700 hover:border-gold-400 text-slate-200 transition-all flex flex-col items-center justify-center shadow hover:scale-105 active:scale-95"
            >
              <span className={`text-2xl ${color} leading-none mb-0.5`}>
                {SUIT_SYMBOLS[suit]}
              </span>
              <span className="text-[10px] font-bold">{label}</span>
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (phase === 'SURRI_DECISION' && isSouthTurn && onSurriDecision) {
    return (
      <div className="bg-slate-950/95 backdrop-blur-md border-2 border-amber-500/80 rounded-2xl p-3 sm:p-3.5 shadow-2xl animate-fade-in flex flex-col items-center gap-2.5 max-w-lg mx-auto">
        <div className="flex items-center justify-between w-full text-xs px-1 gap-2 flex-wrap">
          <div className="flex items-center gap-1.5 text-amber-300 font-bold">
            <Flame className="w-4 h-4 text-amber-400 fill-amber-400" />
            <span>Turn Bid into Surri (13)?</span>
          </div>
          {trumpSuit && (
            <span className="text-[11px] font-semibold bg-black/60 border border-slate-700 px-2 py-0.5 rounded-full text-slate-200">
              Current: {contractBid} {SUIT_SYMBOLS[trumpSuit]}
            </span>
          )}
        </div>

        <p className="text-[10px] sm:text-[11px] text-slate-300 text-center leading-snug">
          Win all 13 tricks and next player <strong>anticlockwise</strong> deals at 0. Fail even 1 and your <strong>partner</strong> deals at 0.
        </p>

        <div className="flex items-center gap-2 w-full">
          <button
            onClick={() => onSurriDecision(true)}
            className="flex-1 min-h-[42px] py-2 px-3 rounded-xl bg-gradient-to-r from-amber-600 via-rose-600 to-amber-600 hover:brightness-110 text-white font-black text-xs sm:text-sm shadow-card-glow ring-1 ring-gold-300 transition-all flex items-center justify-center gap-1.5 active:scale-95"
          >
            <Flame className="w-4 h-4 fill-gold-300 text-gold-300" />
            <span>Call Surri (13)</span>
          </button>

          <button
            onClick={() => onSurriDecision(false)}
            className="flex-1 min-h-[42px] py-2 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-600 font-bold text-xs sm:text-sm transition-all active:scale-95"
          >
            Keep Bid {contractBid}
          </button>
        </div>
      </div>
    );
  }

  return null;
};
