import React, { useState } from 'react';
import { BookOpen, X, Sparkles, Gavel, ShieldCheck, Flame, Zap, Award } from 'lucide-react';

interface RulesModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const RulesModal: React.FC<RulesModalProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<'rules' | 'bidding' | 'play' | 'tram' | 'scoring'>('rules');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 animate-fade-in">
      <div className="bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 border-2 border-gold-500 rounded-2xl max-w-2xl w-full p-4 sm:p-6 shadow-2xl max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
          <div className="flex items-center gap-2">
            <BookOpen className="w-5 h-5 sm:w-6 sm:h-6 text-gold-400" />
            <h2 className="text-lg sm:text-xl font-bold font-serif text-gold-300">
              How to Play Surri (सुर्री)
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="flex gap-1.5 border-b border-slate-800 pb-3 mb-4 overflow-x-auto text-xs">
          <button
            onClick={() => setActiveTab('rules')}
            className={`px-3 py-1.5 rounded-lg font-semibold transition-all whitespace-nowrap ${
              activeTab === 'rules'
                ? 'bg-gold-500 text-slate-950 shadow'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
            }`}
          >
            Overview
          </button>
          <button
            onClick={() => setActiveTab('bidding')}
            className={`px-3 py-1.5 rounded-lg font-semibold transition-all whitespace-nowrap ${
              activeTab === 'bidding'
                ? 'bg-gold-500 text-slate-950 shadow'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
            }`}
          >
            Bidding &amp; Dummy
          </button>
          <button
            onClick={() => setActiveTab('play')}
            className={`px-3 py-1.5 rounded-lg font-semibold transition-all whitespace-nowrap ${
              activeTab === 'play'
                ? 'bg-gold-500 text-slate-950 shadow'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
            }`}
          >
            Trick Play
          </button>
          <button
            onClick={() => setActiveTab('tram')}
            className={`px-3 py-1.5 rounded-lg font-semibold transition-all whitespace-nowrap ${
              activeTab === 'tram'
                ? 'bg-gold-500 text-slate-950 shadow'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
            }`}
          >
            TRAM
          </button>
          <button
            onClick={() => setActiveTab('scoring')}
            className={`px-3 py-1.5 rounded-lg font-semibold transition-all whitespace-nowrap ${
              activeTab === 'scoring'
                ? 'bg-gold-500 text-slate-950 shadow'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
            }`}
          >
            52-Pt Scoring
          </button>
        </div>

        {/* Content Body */}
        <div className="overflow-y-auto space-y-4 pr-1 text-slate-300 text-xs sm:text-sm leading-relaxed">
          {activeTab === 'rules' && (
            <div className="space-y-3">
              <h3 className="text-base font-bold text-gold-300 flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-gold-400" />
                The Essence of Surri
              </h3>
              <p>
                <strong>Surri</strong> is an authentic Indian dealer-centric trick-taking partnership card game with dynamic dealing stakes and a race to avoid crossing 52 points.
              </p>
              <div className="bg-slate-800/60 p-3.5 rounded-xl border border-slate-700/80 space-y-2">
                <div className="flex items-start gap-2">
                  <span className="font-bold text-emerald-400 shrink-0">4 Players, 2 Teams:</span>
                  <span>You and Partner Arjun (North) compete against Vikram (West) and Kabir (East).</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="font-bold text-amber-400 shrink-0">52 Cards:</span>
                  <span>13 cards dealt to each player. Rank order: A (highest), K, Q, J, 10 ... 2 (lowest).</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="font-bold text-sky-400 shrink-0">Trump &amp; Dummy:</span>
                  <span>Winning bidder picks the trump suit (♠, ♥, ♦, ♣). Bids of 10+ reveal partner&apos;s Dummy hand after Trump is selected.</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="font-bold text-gold-400 shrink-0">52-Pt Knockout:</span>
                  <span>Deal starts at 0. Only making a bid as dealer passes the deal clockwise; the first team to push opponents past 52 points wins!</span>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'bidding' && (
            <div className="space-y-3">
              <h3 className="text-base font-bold text-gold-300 flex items-center gap-1.5">
                <Gavel className="w-4 h-4 text-gold-400" />
                Auction Ladder &amp; Dummy Hand
              </h3>
              <p>
                The pre-bid calls <strong>8, 10, 11, 12, 13</strong> represent how many tricks your partnership commits to win:
              </p>
              <div className="space-y-2.5 bg-slate-800/60 p-3.5 rounded-xl border border-slate-700/80">
                <div>
                  <strong className="text-gold-300">Auction Rules:</strong>
                  <ul className="list-disc list-inside mt-1 space-y-1 text-slate-300 text-xs">
                    <li><strong className="text-amber-300">Bid 8 (Opening Only):</strong> Strictly exclusive to the opening bidder (the player clockwise after the dealer) on the very first call.</li>
                    <li><strong className="text-slate-200">Bids 10, 11, 12, 13:</strong> Every player after the opening turn must bid strictly higher than 8 (10+) and higher than the current bid until 3 consecutive players pass.</li>
                    <li><strong className="text-slate-200">All 4 Pass:</strong> If everyone passes without any bid, hands are reshuffled and redealt cleanly.</li>
                  </ul>
                </div>
                <div className="p-2.5 bg-gold-950/30 border border-gold-500/40 rounded-lg">
                  <strong className="text-amber-300 flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5" />
                    Bid 10+ Dummy Reveal:
                  </strong>
                  <span className="text-[11px] block mt-1">
                    Partner&apos;s cards stay hidden during bidding and are revealed face-up in the same layout as your own hand only after the winning bidder selects the trump suit.
                  </span>
                </div>
                <div className="p-2.5 bg-rose-950/30 border border-rose-500/40 rounded-lg">
                  <strong className="text-rose-400 flex items-center gap-1">
                    <Flame className="w-3.5 h-3.5" />
                    Surri (13 Tricks):
                  </strong>
                  <span className="text-[11px] block mt-1">
                    If everyone passes on a bid under 13, the highest bidder may choose Trump and then upgrade their bid to <strong>Surri (13)</strong> before play starts! Win all 13 tricks and the next person <strong>anticlockwise</strong> deals next round at 0; fail even 1 trick and the Surri bidder&apos;s <strong>partner</strong> deals next round at 0.
                  </span>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'play' && (
            <div className="space-y-3">
              <h3 className="text-base font-bold text-gold-300 flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-gold-400" />
                Trick-Taking Rules
              </h3>
              <div className="bg-slate-800/60 p-3.5 rounded-xl border border-slate-700/80 space-y-2 text-xs">
                <p>
                  • <strong className="text-white">Opening Lead:</strong> The player who won the bid leads the first trick. The winner of each trick leads the next.
                </p>
                <p>
                  • <strong className="text-white">Follow Suit:</strong> You must play a card of the led suit if you have one. Playable cards are highlighted with a golden border.
                </p>
                <p>
                  • <strong className="text-white">Trump &amp; Sloughing:</strong> If you have no cards in the led suit, you may cut (trump) with a card from the Trump Suit (marked ★) or discard any off-suit card.
                </p>
                <p>
                  • <strong className="text-white">Winning Tricks:</strong> Highest trump wins the trick; otherwise, highest card of the led suit wins. Tricks count toward Team US vs Team THEM.
                </p>
              </div>
            </div>
          )}

          {activeTab === 'tram' && (
            <div className="space-y-3">
              <h3 className="text-base font-bold text-gold-300 flex items-center gap-1.5">
                <Zap className="w-4 h-4 text-gold-400" />
                TRAM: The Rest Are Mine!
              </h3>
              <p>
                When on lead, if you hold only guaranteed master cards that no opponent can beat or trump, tap the golden <strong>Claim TRAM</strong> button!
              </p>
              <div className="bg-slate-800/60 p-3.5 rounded-xl border border-slate-700/80 space-y-2 text-xs">
                <p>
                  • The engine verifies whether opponents still hold higher cards or enough trumps to stop your winners.
                </p>
                <p>
                  • If verified valid, all remaining tricks in the round are immediately claimed for your partnership!
                </p>
              </div>
            </div>
          )}

          {activeTab === 'scoring' && (
            <div className="space-y-3">
              <h3 className="text-base font-bold text-gold-300 flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-gold-400" />
                Authentic Surri Dealing &amp; 52-Point Knockout
              </h3>
              <p>
                In Surri, the dealer is said to be <strong>dealing at x</strong>, where <strong>x</strong> represents their team&apos;s current score:
              </p>
              <div className="space-y-2 bg-slate-800/60 p-3.5 rounded-xl border border-slate-700/80 text-xs">
                <div className="p-2.5 bg-slate-900 border border-slate-700 rounded-lg">
                  <strong className="text-amber-300">1. Initial Deal:</strong>
                  <p className="mt-0.5 text-slate-300">The dealer begins the initial match dealing at <strong>x = 0</strong>.</p>
                </div>

                <div className="p-2.5 bg-emerald-950/40 border border-emerald-500/40 rounded-lg">
                  <strong className="text-emerald-300">2. Dealer Makes Bid n (Dealing at x):</strong>
                  <p className="mt-0.5 text-slate-300">
                    The deal passes clockwise to the next player! The next player deals at <strong>(n - x)</strong>.
                  </p>
                </div>

                <div className="p-2.5 bg-rose-950/40 border border-rose-500/40 rounded-lg">
                  <strong className="text-rose-300">3. Dealer Bids n and Fails:</strong>
                  <p className="mt-0.5 text-slate-300">
                    The same dealer retains the deal and deals again at <strong>(x + 2n)</strong> (or <strong>2n</strong> from 0).
                  </p>
                </div>

                <div className="p-2.5 bg-amber-950/40 border border-amber-500/40 rounded-lg">
                  <strong className="text-amber-300">4. Non-Dealing Team Wins the Bid of n:</strong>
                  <p className="mt-0.5 text-slate-300">
                    • If non-dealing team <strong>makes</strong> n: dealer retains the deal at <strong>(x + n)</strong>.
                    <br />
                    • If non-dealing team <strong>loses</strong> (fails): dealer retains the deal at <strong>(x - 2n)</strong>.
                  </p>
                </div>

                <div className="pt-2 border-t border-slate-700 text-gold-300 font-bold flex items-center gap-1.5">
                  <Award className="w-4 h-4 text-gold-400 shrink-0" />
                  <span>5. Surri (13): Make 13/13 → anticlockwise next deals at 0. Fail → partner deals at 0.</span>
                </div>
                <div className="text-amber-300 font-bold flex items-center gap-1.5">
                  <Award className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>6. Match Victory: You win as soon as the opposing team crosses 52 points (&gt; 52)!</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="mt-4 pt-3 border-t border-slate-800 flex justify-end">
          <button
            onClick={onClose}
            className="bg-gold-500 hover:bg-gold-400 text-slate-950 font-bold text-xs px-5 py-2 rounded-xl transition-colors shadow"
          >
            Got it, Let's Play!
          </button>
        </div>
      </div>
    </div>
  );
};
