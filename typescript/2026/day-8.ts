import { Day } from '../structure-types.ts';

export const day8: Day = {
  '1': part1,
  '2': part2,
  both,
};

function part1(input: string): string {
  return solve(parseInput(input));
}

function part2(input: string): string {
  const { seed, start, length } = parseInput(input);
  return solve({ seed, start: start + 100000000000000, length });
}

function both(input: string): [string, string] {
  const { seed, start, length } = parseInput(input);
  return [
    solve({ seed, start, length }),
    solve({ seed, start: start + 100000000000000, length }),
  ];
}

function solve({
  seed,
  start,
  length,
}: {
  seed: string;
  start: number;
  length: number;
}) {
  const charAt = (n: number) => {
    if (seed.length > n) {
      return seed[n];
    }
    const rem = n - seed.length + 1;
    const lastNatural = Math.ceil((-1 + Math.sqrt(1 + 8 * rem)) / 2);
    const sumNaturals = (lastNatural * (lastNatural + 1)) / 2;
    const totalLength = seed.length + sumNaturals;
    const indexFromEnd = totalLength - n - 1;
    const charIndex = lastNatural + indexFromEnd - 1;
    return charAt(charIndex);
  };
  let str = '';
  const startIndex = start - 1;
  for (let i = startIndex; i < startIndex + length; i++) {
    str += charAt(i);
  }
  return str;
}

function parseInput(input: string) {
  const lines = input.trim().split(/\r?\n|\r/);
  const seed = lines[0].trim().split(/\s+/)[1];
  const start = Number.parseInt(lines[1].trim().split(/\s+/)[2]);
  const length = Number.parseInt(lines[2].trim().split(/\s+/)[2]);
  return { seed, start, length };
}
