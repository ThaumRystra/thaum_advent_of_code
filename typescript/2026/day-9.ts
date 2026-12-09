import { Day } from '../structure-types.ts';

export const day9: Day = {
  '1': part1,
  '2': part2,
  both,
};

function part1(input: string): number {
  const board = parseInput(input);
  const locationsToCheck: [number, number][] = [];
  const setTile = (row: number, col: number, value: Tile) => {
    // Set this tile
    board[row][col] = value;
    // printBoard(board);
    // Schedule the tiles around it to re-check
    locationsToCheck.push([row - 1, col]);
    locationsToCheck.push([row, col - 1]);
    locationsToCheck.push([row + 1, col]);
    locationsToCheck.push([row, col + 1]);
  };
  const checkLocation = ([row, col]: [number, number]) => {
    if (board[row]?.[col] !== '.') return;
    const up = board[row - 1]?.[col];
    const left = board[row]?.[col - 1];
    const down = board[row + 1]?.[col];
    const right = board[row]?.[col + 1];
    const mustConnectUp = up === '|' || up === 'F' || up === '7';
    const mustNotConnectUp = !mustConnectUp && up !== '.';
    const mustConnectLeft = left === '-' || left === 'F' || left === 'L';
    const mustNotConnectLeft = !mustConnectLeft && left !== '.';
    const mustConnectDown = down === '|' || down === 'J' || down === 'L';
    const mustNotConnectDown = !mustConnectDown && down !== '.';
    const mustConnectRight = right === '-' || right === '7' || right === 'J';
    const mustNotConnectRight = !mustConnectRight && right !== '.';
    if (
      (mustConnectUp && mustConnectRight) ||
      (mustNotConnectDown && mustNotConnectLeft)
    ) {
      setTile(row, col, 'L');
    } else if (
      (mustConnectDown && mustConnectRight) ||
      (mustNotConnectLeft && mustNotConnectUp)
    ) {
      setTile(row, col, 'F');
    } else if (
      (mustConnectDown && mustConnectLeft) ||
      (mustNotConnectRight && mustNotConnectUp)
    ) {
      setTile(row, col, '7');
    } else if (
      (mustConnectUp && mustConnectLeft) ||
      (mustNotConnectDown && mustNotConnectRight)
    ) {
      setTile(row, col, 'J');
    } else if (
      (mustConnectLeft && mustConnectRight) ||
      (mustNotConnectUp && mustNotConnectDown)
    ) {
      setTile(row, col, '-');
    } else if (
      (mustConnectDown && mustConnectUp) ||
      (mustNotConnectLeft && mustNotConnectRight)
    ) {
      setTile(row, col, '|');
    }
  };
  board.forEach((line, row) => {
    line.forEach((tile, col) => {
      if (tile === '.') {
        locationsToCheck.push([row, col]);
      }
    });
  });

  // Solve
  // printBoard(board);
  while (locationsToCheck.length) {
    checkLocation(locationsToCheck.pop()!);
  }
  return boardCost(board);
}

const componentCost: { [K in Tile]: number } = {
  '#': 0,
  '.': 0,
  '|': 2,
  '-': 3,
  F: 5,
  '7': 7,
  L: 11,
  J: 13,
};

function cost(row: number, col: number, tile: Tile) {
  const rowFactor = row;
  const colFactor = col * 1000;
  const positionFactor = 1 + rowFactor + colFactor;
  const componentFactor = componentCost[tile];
  return positionFactor * componentFactor;
}

function boardCost(board: Tile[][]) {
  return board.reduce(
    (acc, line, row) =>
      acc + line.reduce((acc2, tile, col) => acc2 + cost(row, col, tile), 0),
    0,
  );
}

function printBoard(board: Tile[][]) {
  console.log(
    board.map((line) => line.map((tile) => tile).join('')).join('\n') + '\n\n',
  );
}

function part2(input: string): string {}

function both(input: string): [string, string] {}

type Tile = '#' | '.' | '|' | '-' | 'F' | '7' | 'L' | 'J';

function parseInput(input: string) {
  return input
    .trim()
    .split(/\r?\n|\r/)
    .map((line) => line.trim().split('') as Tile[]);
}
