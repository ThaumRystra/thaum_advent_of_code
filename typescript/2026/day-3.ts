import { Day } from '../structure-types.ts';

export const day3: Day = {
  '1': part1,
  '2': part2,
};

function part1(input: string): number {
  const map = parseInput(input);
  let totalSquares = 0;

  for (let rowIndex = 0; rowIndex < map.length; rowIndex++) {
    const row = map[rowIndex];
    for (let colIndex = 0; colIndex < row.length; colIndex++) {
      for (
        let offset = 1;
        offset < row.length - colIndex && offset < map.length - rowIndex;
        offset++
      ) {
        const isSquare =
          map[rowIndex][colIndex] === '#' &&
          map[rowIndex + offset][colIndex] === '#' &&
          map[rowIndex][colIndex + offset] === '#' &&
          map[rowIndex + offset][colIndex + offset] === '#';
        if (isSquare) {
          totalSquares += 1;
        }
      }
    }
  }
  return totalSquares;
}

function part2(input: string): number {
  const map = parseInput(input);
  let totalSquares = 0;
  const foundSquares = new Set();

  for (let rowIndex = 0; rowIndex < map.length; rowIndex++) {
    const row = map[rowIndex];
    for (let colIndex = 0; colIndex < row.length; colIndex++) {
      for (
        let offset = 1;
        offset < row.length && offset < map.length;
        offset++
      ) {
        for (
          let rotationOffset = 0;
          rotationOffset < map.length;
          rotationOffset++
        ) {
          const isSquare =
            map[rowIndex]?.[colIndex + rotationOffset] === '#' &&
            map[rowIndex + rotationOffset]?.[colIndex + offset] === '#' &&
            map[rowIndex + offset - rotationOffset]?.[colIndex] === '#' &&
            map[rowIndex + offset]?.[colIndex + offset - rotationOffset] ===
              '#';
          if (isSquare) {
            const key = [
              rowIndex + ',' + (colIndex + rotationOffset),
              rowIndex + rotationOffset + ',' + (colIndex + offset),
              rowIndex + offset - rotationOffset + ',' + colIndex,
              rowIndex + offset + ',' + (colIndex + offset - rotationOffset),
            ]
              .sort()
              .join();
            if (foundSquares.has(key)) continue;
            foundSquares.add(key);
            totalSquares += 1;
          }
        }
      }
    }
  }
  return totalSquares;
}

type Point = '.' | '#';

function parseInput(input: String): Point[][] {
  return input
    .trim()
    .split('\n')
    .map((line) => line.split('')) as Point[][];
}
