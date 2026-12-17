import { Card, PlayedCard, PlayerId, Rank, SignalType, Suit, Trick } from './types';
import { determineTrickWinner, getPartner, getTeam, getValidPlays, isSameTeam, getNextValidBid } from './rules';
import { SUITS } from './deck';

/**
 * Evaluates the hand and generates a support signal: 'major', 'minor', or 'pass'.
 * Major suits: Spades and Hearts.
 * Minor suits: Clubs and Diamonds.
 */
export function generateSignal(hand: Card[]): SignalType {
  let majorPoints = 0;
  let minorPoints = 0;

  hand.forEach((card) => {
    let weight = 0;
    if (card.rank === 'A') weight = 4;
    else if (card.rank === 'K') weight = 3;
    else if (card.rank === 'Q') weight = 2;
    else if (card.rank === 'J') weight = 1;

    if (card.suit === 'spades' || card.suit === 'hearts') {
      majorPoints += weight;
    } else {
      minorPoints += weight;
    }
  });

  // Count distribution
  const spades = hand.filter((c) => c.suit === 'spades').length;
  const hearts = hand.filter((c) => c.suit === 'hearts').length;
  const diamonds = hand.filter((c) => c.suit === 'diamonds').length;
  const clubs = hand.filter((c) => c.suit === 'clubs').length;

  const majorLength = Math.max(spades, hearts);
  const minorLength = Math.max(diamonds, clubs);

  if (majorPoints >= 6 || (majorPoints >= 4 && majorLength >= 5)) {
    return 'major';
  }
  if (minorPoints >= 6 || (minorPoints >= 4 && minorLength >= 5)) {
    return 'minor';
  }
  return 'pass';
}

/**
 * Determines the best trump suit for the hand based on length and honors.
 */
export function chooseTrump(hand: Card[], partnerSignal: SignalType | null = null): Suit {
  const suitScores: Record<Suit, number> = {
    spades: 0,
    hearts: 0,
    diamonds: 0,
    clubs: 0,
  };

  SUITS.forEach((suit) => {
    const cards = hand.filter((c) => c.suit === suit);
    let score = cards.length * 3; // 3 points per card

    cards.forEach((c) => {
      if (c.rank === 'A') score += 4;
      else if (c.rank === 'K') score += 3;
      else if (c.rank === 'Q') score += 2;
      else if (c.rank === 'J') score += 1;
    });

    if (partnerSignal === 'major' && (suit === 'spades' || suit === 'hearts')) {
      score += 4;
    } else if (partnerSignal === 'minor' && (suit === 'diamonds' || suit === 'clubs')) {
      score += 4;
    }

    suitScores[suit] = score;
  });

  let bestSuit: Suit = 'spades';
  let maxScore = -1;

  for (const suit of SUITS) {
    if (suitScores[suit] > maxScore) {
      maxScore = suitScores[suit];
      bestSuit = suit;
    }
  }

  return bestSuit;
}

/**
 * Calculates estimated tricks for bidding.
 */
export function estimateTricks(
  hand: Card[],
  trumpSuit: Suit,
  partnerSignal: SignalType | null
): number {
  let tricks = 0;

  // 1. High card points and distribution in all suits
  const suitCards: Record<Suit, Card[]> = {
    spades: hand.filter((c) => c.suit === 'spades'),
    hearts: hand.filter((c) => c.suit === 'hearts'),
    diamonds: hand.filter((c) => c.suit === 'diamonds'),
    clubs: hand.filter((c) => c.suit === 'clubs'),
  };

  const trumpCount = suitCards[trumpSuit].length;

  SUITS.forEach((suit) => {
    const cards = suitCards[suit];
    const hasAce = cards.some((c) => c.rank === 'A');
    const hasKing = cards.some((c) => c.rank === 'K');
    const hasQueen = cards.some((c) => c.rank === 'Q');
    const hasJack = cards.some((c) => c.rank === 'J');

    if (hasAce) tricks += 1.0;
    if (hasKing) {
      if (hasAce || cards.length >= 2) tricks += 0.8;
      else tricks += 0.35;
    }
    if (hasQueen) {
      if (cards.length >= 3 || (cards.length >= 2 && (hasAce || hasKing))) tricks += 0.5;
      else tricks += 0.15;
    }
    if (hasJack && cards.length >= 3 && (hasAce || hasKing || hasQueen)) {
      tricks += 0.25;
    }

    // Extra length tricks in trump suit
    if (suit === trumpSuit) {
      if (trumpCount >= 4) {
        tricks += (trumpCount - 3) * 0.85;
      }
    } else {
      // Short suit ruffing value when holding adequate trumps
      if (trumpCount >= 3) {
        if (cards.length === 0) tricks += 1.1;
        else if (cards.length === 1) tricks += 0.6;
        else if (cards.length === 2 && trumpCount >= 4) tricks += 0.25;
      }
    }
  });

  // Partner expected trick contribution in a 13-trick partnership deal (~3.25 baseline + coordination edge)
  if (partnerSignal === 'major' && (trumpSuit === 'spades' || trumpSuit === 'hearts')) {
    tricks += 4.25;
  } else if (partnerSignal === 'minor' && (trumpSuit === 'diamonds' || trumpSuit === 'clubs')) {
    tricks += 4.25;
  } else if (partnerSignal) {
    tricks += 3.0;
  } else {
    tricks += 3.5;
  }

  return Math.min(13, Math.round(tricks));
}

/**
 * AI Bidding decision based on Surri ladder: 8, 10, 11, 12, 13
 * Note: Bid 8 is only present in availableBids for the opening bidder (next to dealer).
 * Returns an allowed number (8, 10, 11, 12, 13) or 'pass'.
 */
export function chooseBid(
  hand: Card[],
  partnerSignal: SignalType | null,
  currentHighestBid: number,
  availableBids: number[],
  options?: { isPartnerHighest?: boolean }
): number | 'pass' {
  if (availableBids.length === 0) {
    return 'pass';
  }

  const bestTrump = chooseTrump(hand, partnerSignal);
  const estimated = estimateTricks(hand, bestTrump, partnerSignal);

  // If partner currently holds the contract, only override if we hold a huge upgrade or want 10+ Dummy control over an 8
  if (options?.isPartnerHighest) {
    if (currentHighestBid === 8 && estimated >= 10 && availableBids.includes(10)) {
      return 10;
    }
    if (estimated >= currentHighestBid + 2 && availableBids.includes(currentHighestBid + 1)) {
      return currentHighestBid + 1;
    }
    return 'pass';
  }

  // Slam 13 consideration only with monster 13-trick expectation
  if (estimated >= 13 && availableBids.includes(13) && Math.random() > 0.35) {
    return 13;
  }

  // Filter available bids that the combined partnership hand can realistically support
  const qualifyingBids = availableBids.filter((b) => estimated >= b);
  if (qualifyingBids.length > 0) {
    // Opening bidder with 10+ strength: bid 10 directly half the time, or tease with 8
    if (availableBids.includes(8) && estimated >= 10 && availableBids.includes(10)) {
      return Math.random() > 0.4 ? 10 : 8;
    }
    // Bid the lowest qualifying step up so we don't over-commit unnecessarily; raise again if outbid
    const nonSlamQualifying = qualifyingBids.filter((b) => b < 13);
    if (nonSlamQualifying.length > 0) {
      return nonSlamQualifying[0];
    }
    return qualifyingBids[0];
  }

  return 'pass';
}

/**
 * AI Card Play: Selects the best legal card to play from hand.
 */
export function chooseCardToPlay(
  hand: Card[],
  trick: Trick,
  trumpSuit: Suit | null,
  player: PlayerId
): Card {
  const validCards = getValidPlays(hand, trick.leadSuit);

  if (validCards.length === 1) {
    return validCards[0];
  }

  // 1. AI is LEADING the trick
  if (trick.cards.length === 0) {
    // Prefer cashing side Aces
    const sideAces = validCards.filter(
      (c) => c.rank === 'A' && (!trumpSuit || c.suit !== trumpSuit)
    );
    if (sideAces.length > 0) {
      return sideAces[0];
    }

    // Or lead high trump if holds dominant trump
    if (trumpSuit) {
      const trumps = validCards.filter((c) => c.suit === trumpSuit);
      const hasAce = trumps.some((c) => c.rank === 'A');
      if (hasAce && trumps.length >= 4) {
        return trumps.find((c) => c.rank === 'A')!;
      }
    }

    // Lead low from longest suit
    const suitCounts: Record<Suit, Card[]> = {
      spades: validCards.filter((c) => c.suit === 'spades'),
      hearts: validCards.filter((c) => c.suit === 'hearts'),
      diamonds: validCards.filter((c) => c.suit === 'diamonds'),
      clubs: validCards.filter((c) => c.suit === 'clubs'),
    };

    let bestSuitCards: Card[] = validCards;
    let maxLen = -1;
    for (const suit of SUITS) {
      if (suitCounts[suit].length > maxLen) {
        maxLen = suitCounts[suit].length;
        bestSuitCards = suitCounts[suit];
      }
    }

    // Play lowest from this suit
    return [...bestSuitCards].sort((a, b) => a.value - b.value)[0];
  }

  // 2. AI is FOLLOWING the trick
  const { winner: currentWinner, winningCard: currentWinningCard } = determineTrickWinner(
    trick.cards,
    trumpSuit
  );
  const partnerWins = isSameTeam(player, currentWinner);

  // If partner is currently winning the trick:
  if (partnerWins) {
    // Third-hand high: if an opponent still plays 4th and partner only holds a weak non-trump card (<= 10),
    // overtake with an Ace/King/Queen in the lead suit to protect the trick
    const isFourthLeft = trick.cards.length === 2;
    const winningIsTrump = trumpSuit && currentWinningCard.suit === trumpSuit;
    if (isFourthLeft && !winningIsTrump && currentWinningCard.value <= 10) {
      const strongFollows = validCards
        .filter((c) => c.suit === trick.leadSuit && c.value >= 12)
        .sort((a, b) => a.value - b.value);
      if (strongFollows.length > 0) {
        return strongFollows[0];
      }
    }

    // Otherwise slough / play lowest valid card (prefer non-trump)
    const nonTrumps = validCards.filter((c) => !trumpSuit || c.suit !== trumpSuit);
    if (nonTrumps.length > 0) {
      return [...nonTrumps].sort((a, b) => a.value - b.value)[0];
    }
    return [...validCards].sort((a, b) => a.value - b.value)[0];
  }

  // Opponent is winning the trick:
  // Find cards that can beat the current winning card
  const winningPlays = validCards.filter((card) => {
    const simulatedTrick: PlayedCard[] = [...trick.cards, { playerId: player, card }];
    const res = determineTrickWinner(simulatedTrick, trumpSuit);
    return res.winner === player;
  });

  if (winningPlays.length > 0) {
    // Play the lowest winning card (don't waste an Ace if Queen beats it)
    return [...winningPlays].sort((a, b) => a.value - b.value)[0];
  }

  // Cannot win the trick: throw away the lowest useless card
  // Prefer throwing off-suit non-trump lowest card
  const nonTrumps = validCards.filter((c) => !trumpSuit || c.suit !== trumpSuit);
  if (nonTrumps.length > 0) {
    return [...nonTrumps].sort((a, b) => a.value - b.value)[0];
  }

  return [...validCards].sort((a, b) => a.value - b.value)[0];
}

/**
 * Evaluates after trump selection whether the winning bidder (< 13) should upgrade
 * their contract to Surri (all 13 tricks).
 */
export function shouldAIConvertToSurri(
  hand: Card[],
  partnerHand: Card[] | null,
  trumpSuit: Suit,
  currentBid: number,
  partnerSignal: SignalType | null
): boolean {
  if (currentBid >= 13) return false;

  if (partnerHand) {
    const combined = [...hand, ...partnerHand];
    const combinedTrumps = combined.filter((c) => c.suit === trumpSuit);
    const hasTrumpAce = combinedTrumps.some((c) => c.rank === 'A');
    const hasTrumpKing = combinedTrumps.some((c) => c.rank === 'K');

    if (!hasTrumpAce || (!hasTrumpKing && combinedTrumps.length < 8)) {
      return false;
    }

    let sideLosers = 0;
    for (const suit of SUITS) {
      if (suit === trumpSuit) continue;
      const s1 = hand.filter((c) => c.suit === suit);
      const s2 = partnerHand.filter((c) => c.suit === suit);
      const allSuit = [...s1, ...s2];
      const maxLen = Math.max(s1.length, s2.length);
      if (maxLen === 0) continue;

      const minLen = Math.min(s1.length, s2.length);
      const hasA = allSuit.some((c) => c.rank === 'A');
      const hasK = allSuit.some((c) => c.rank === 'K');
      const hasQ = allSuit.some((c) => c.rank === 'Q');

      if (!hasA) {
        if (minLen > 0 || combinedTrumps.length < 6) sideLosers += 1;
      } else if (!hasK && maxLen >= 2 && minLen >= 1) {
        sideLosers += 1;
      } else if (!hasQ && maxLen >= 3 && minLen >= 2) {
        sideLosers += 1;
      }
    }

    return sideLosers === 0 && combinedTrumps.length >= 6;
  }

  // Bid 8 (Dummy still hidden): only convert with an extraordinary single-hand fortress
  const myTrumps = hand.filter((c) => c.suit === trumpSuit);
  const hasMyTrumpAce = myTrumps.some((c) => c.rank === 'A');
  const hasMyTrumpKing = myTrumps.some((c) => c.rank === 'K');
  return (
    myTrumps.length >= 5 &&
    hasMyTrumpAce &&
    hasMyTrumpKing &&
    estimateTricks(hand, trumpSuit, partnerSignal) >= 13
  );
}

/**
 * Generate friendly chat lines for bots during bidding/plays.
 */
export function getBotChat(event: 'bid_pass' | 'bid_made' | 'bid_13' | 'tram' | 'signal_major' | 'signal_minor' | 'signal_pass'): string {
  const dialogues: Record<string, string[]> = {
    bid_pass: ['Passing this one.', 'Cards are looking dry, pass!', 'Pass.'],
    bid_made: ['I will take this!', 'Deal me in!', 'Strong cards here!'],
    bid_13: ['Surri! Going for all 13 tricks!', 'Calling Surri (13)! All in!'],
    tram: ['The Rest Are Mine! TRAM!', 'No need to play out, all winners here!'],
    signal_major: ['Major strength ready, partner!', 'Heavy in Spades/Hearts!'],
    signal_minor: ['Got minor backup for you!', 'Clubs/Diamonds ready.'],
    signal_pass: ['Quiet hand, be careful.', 'Low support here.'],
  };
  const list = dialogues[event] || ['...'];
  return list[Math.floor(Math.random() * list.length)];
}
