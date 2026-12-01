import readInput from '../read-input.ts';
import { Day } from '../structure-types.ts';

export const day1: Day = {
  '1': part1,
  '2': part2,
};

function part1(): number {
  const [a, b, c] = idsByFrequency();
  return a * b * c;
}

function part2(): number {
  const [a, b, c] = idsByFrequency().reverse();
  return a * b * c;
}

function idsByFrequency() {
  const ids = parseInput();
  const counts = new Map<number, number>();

  ids.forEach((id) => {
    const count = counts.get(id) ?? 0;
    counts.set(id, count + 1);
  });

  return Array.from(counts.entries())
    .sort((a, b) => b[1] - a[1])
    .map(([id, _count]) => id);
}

function parseInput() {
  const input = readInput(2026, 1);
  const result = input
    .trim()
    .split(/\s+/)
    .map((s) => Number.parseInt(s, 10));

  return result;
}
