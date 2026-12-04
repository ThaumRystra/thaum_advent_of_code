import { Day } from '../structure-types.ts';

export const day4: Day = {
  '1': part1,
  '2': part2,
  both,
};

function part1(input: string): number {
  const lines = parseInput(input);
  let count = 0;
  lineLoop: for (const line of lines) {
    for (let len = 1; len <= line.length; len++) {
      const candidateSet = new Set();
      offsetLoop: for (let offset = 0; offset < len; offset++) {
        let candidate = line.slice(offset, offset + len);
        if (candidateSet.has(candidate)) continue offsetLoop;
        candidateSet.add(candidate);
        checkLoop: for (let i = 0; i < line.length; i++) {
          const candidateIndex = i % len;
          const expected = line[i];
          const found = candidate[candidateIndex];
          if (expected !== '?' && found !== expected) {
            if (found === '?') {
              candidate = replaceAt(candidate, candidateIndex, expected);
              i = -1;
              continue checkLoop;
            } else {
              continue offsetLoop;
            }
          }
        }
        count += candidate.length;
        continue lineLoop;
      }
    }
  }
  return count;
}

function replaceAt(str: string, index: number, replacement: string) {
  if (index < 0 || index >= str.length) return str;
  return str.slice(0, index) + replacement + str.slice(index + 1);
}

function part2(input: string): number {
  const barcode = input.replaceAll(/\s+/gi, '');
  return part1(barcode);
}

function both(input: string): [number, number] {
  return [part1(input), part2(input)];
}

function parseInput(input: String): string[] {
  return input
    .trim()
    .split('\n')
    .map((line) => line.trim());
}
