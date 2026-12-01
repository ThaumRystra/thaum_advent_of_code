import readInput from '../read-input.ts';
import { Day } from '../structure-types.ts';

export const day7: Day = {
  '1': part1,
  '2': part2,
};

function part1(): number {
  const input = readInput(2023, 7);
  const hands = input
    .split('\n')
    .map((line) => {
      const [hand, bid] = line.split(/\s+/);
      return { hand: hand as unknown as Hand, bid: Number.parseInt(bid) };
    })
    .sort((a, b) => compare(b.hand, a.hand));
  let total = 0;
  for (let i = 0; i < hands.length; i++) {
    const mul = i + 1;
    const result = mul * hands[i].bid;
    total += result;
  }
  return total;
}

function part2(): number {
  const input = readInput(2023, 7);
  const hands = input
    .split('\n')
    .map((line) => {
      const [hand, bid] = line.split(/\s+/);
      return { hand: hand as unknown as Hand, bid: Number.parseInt(bid) };
    })
    .sort((a, b) => compare(b.hand, a.hand, true));
  let total = 0;
  for (let i = 0; i < hands.length; i++) {
    const mul = i + 1;
    const result = mul * hands[i].bid;
    total += result;
  }
  return total;
}

const rank = [
  'A',
  'K',
  'Q',
  'J',
  'T',
  '9',
  '8',
  '7',
  '6',
  '5',
  '4',
  '3',
  '2',
] as const;

type Card = (typeof rank)[number];

type Hand = Card[];
type Match = { type: Card; count: number };

const handRanks = [
  'five',
  'four',
  'full-house',
  'three',
  'two-pair',
  'one-pair',
  'high-card',
];

type HandRank = (typeof handRanks)[number];

const memo: Map<Hand, HandRank> = new Map();

function group(hand: Hand) {
  const matches: Match[] = [];
  for (const card of hand) {
    const match = matches.find((match) => match.type === card);
    if (match) {
      match.count += 1;
    } else {
      matches.push({ type: card, count: 1 });
    }
  }
  return matches.sort((a, b) => b.count - a.count);
}

function groupWithJokers(hand: Hand) {
  const matches: Match[] = [];
  let numJokers = 0;
  for (const card of hand) {
    if (card === 'J') {
      numJokers += 1;
      continue;
    }
    const match = matches.find((match) => match.type === card);
    if (match) {
      match.count += 1;
    } else {
      matches.push({ type: card, count: 1 });
    }
  }
  matches.sort((a, b) => b.count - a.count);
  if (matches[0]) {
    matches[0].count += numJokers;
  } else {
    matches.push({ type: 'J', count: numJokers });
  }
  return matches;
}

function scoreHand(hand: Hand, withJokers?: true): HandRank {
  const match = withJokers ? groupWithJokers(hand) : group(hand);
  switch (true) {
    case match[0].count === 5:
      return 'five';
    case match[0].count === 4:
      return 'four';
    case match[0].count === 3 && match[1].count === 2:
      return 'full-house';
    case match[0].count === 3:
      return 'three';
    case match[0].count === 2 && match[1].count === 2:
      return 'two-pair';
    case match[0].count === 2:
      return 'one-pair';
    default:
      return 'high-card';
  }
}

function memoScoreHand(hand: Hand, withJokers?: true): HandRank {
  const memoResult = memo.get(hand);
  if (memoResult) return memoResult;
  const result = scoreHand(hand, withJokers);
  memo.set(hand, result);
  return result;
}

function compare(a: Hand, b: Hand, withJokers?: true) {
  const rankA = memoScoreHand(a, withJokers);
  const rankB = memoScoreHand(b, withJokers);
  const indexA = handRanks.indexOf(rankA);
  const indexB = handRanks.indexOf(rankB);
  if (indexA !== indexB) return indexA - indexB;
  for (let i = 0; i < a.length; i++) {
    const iA = withJokers ? rankWithJokers.indexOf(a[i]) : rank.indexOf(a[i]);
    const iB = withJokers ? rankWithJokers.indexOf(b[i]) : rank.indexOf(b[i]);
    if (iA === iB) continue;
    return iA - iB;
  }
  return 0;
}

const rankWithJokers = [
  'A',
  'K',
  'Q',
  'T',
  '9',
  '8',
  '7',
  '6',
  '5',
  '4',
  '3',
  '2',
  'J',
] as const;
