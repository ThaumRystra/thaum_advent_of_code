import readInput from '../read-input.ts';
import { Day } from '../structure-types.ts';

export const day2: Day = {
  '1': part1,
  '2': part2,
};

function part1(): number {
  const input = parseInput();
  return followWaypoints(input);
}

function part2(): number {
  const input = parseInput();
  const counts = {
    r: 0,
    o: 0,
    y: 0,
    g: 0,
    b: 0,
    v: 0,
  };
  for (const char of input) {
    counts[char as Color] += 1;
  }
  let current: Color = 'r';
  let path = '';
  while (true) {
    const next = bestColor(current, counts);
    if (!next) break;
    path += next.repeat(counts[next]);
    counts[next] = 0;
    current = next;
  }
  return followWaypoints(path);
}

function bestColor(current: Color, counts: typeof colors) {
  const startIndex = colorList.indexOf(current);
  let currentIndex = startIndex;
  while (true) {
    const colorCandidate = colorList.at(currentIndex)!;
    if (counts[colorCandidate] > 0) return colorCandidate;
    currentIndex -= 1;
    if (currentIndex < 0) currentIndex += 6;
    if (currentIndex === startIndex) return null;
  }
}

function parseInput() {
  return readInput(2026, 2);
}

function followWaypoints(input: string) {
  let current: Color = 'r';
  let distance = 0;
  for (const char of input) {
    distance += distanceBetween(current, char as Color);
    current = char as Color;
  }
  return distance;
}

const colors = {
  r: 0,
  o: 1,
  y: 2,
  g: 3,
  b: 4,
  v: 5,
};

const colorList = Object.keys(colors) as Color[];

type Color = keyof typeof colors;

function distanceBetween(current: Color, destination: Color) {
  const left = colors[current];
  let right = colors[destination];
  if (right <= left) {
    right += 6;
  }
  return right - left;
}
