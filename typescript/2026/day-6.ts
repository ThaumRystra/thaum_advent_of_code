import { Day } from '../structure-types.ts';

export const day6: Day = {
  '1': part1,
  '2': part2,
  both,
};

function part1(input: string): string {
  const map = parseInput(input);
  const corners: string[] = [];
  for (const label in map) {
    const node = map[label];
    if (node.edges.size < 3) {
      corners.push(node.label);
    }
  }
  let filled = new Set<string>();
  let toFillNext = new Set(corners);
  let lastFilled = '-';
  while (toFillNext.size) {
    const nextSet = new Set<string>();
    toFillNext.forEach((label) => {
      const node = map[label];
      toFillNext.delete(label);
      filled.add(label);
      lastFilled = label;
      node.edges.forEach((e) => {
        if (filled.has(e)) return;
        nextSet.add(e);
      });
    });
    toFillNext = nextSet;
  }
  return lastFilled;
}

function part2(input: string): string {
  const map = parseInput(input);
  const grid = solveGrid(map);
  return getTransformed(grid);
}

function solveGrid(map: ReturnType<typeof parseInput>) {
  const nodes = Object.keys(map);
  const corners = new Set<string>();
  const edges = new Set<string>();
  for (const label in map) {
    const node = map[label];
    if (node.edges.size < 3) {
      corners.add(node.label);
    }
    if (node.edges.size < 4) {
      edges.add(node.label);
    }
  }
  const length = Math.sqrt(nodes.length);
  const grid: (Node | null)[][] = Array.from({ length }, () =>
    Array(length).fill(null),
  );
  const getNextSpot = (row: number, col: number, length: number) => {
    if (col <= length - 2) return { row, col: col + 1 };
    if (row <= length - 2) return { row: row + 1, col: 0 };
    return null;
  };
  // Backtacking algo to attempt to fill in map
  const fillBlock = (
    row: number,
    col: number,
    pieces: Set<string>,
  ): boolean => {
    if (pieces.size === 0) return true;
    let candidates = pieces;
    // corners can only have 2 edges, sides 3
    const maxEdges =
      (row === 0 || row === length - 1) && (col === 0 || col === length - 1)
        ? 2
        : row === 0 || row === length - 1 || col === 0 || col === length - 1
          ? 3
          : 4;
    if (maxEdges === 2) candidates = candidates.intersection(corners);
    if (maxEdges === 3) candidates = candidates.intersection(edges);
    // find neighbors
    const left = grid[row]?.[col - 1];
    const up = grid[row - 1]?.[col];
    const right = grid[row]?.[col + 1];
    const down = grid[row + 1]?.[col];
    // Must connect
    if (left) candidates = candidates.intersection(left.edges);
    if (right) candidates = candidates.intersection(right.edges);
    if (up) candidates = candidates.intersection(up.edges);
    if (down) candidates = candidates.intersection(down.edges);

    if (!candidates.size) {
      return false;
    }

    for (const candidate of candidates) {
      const node = map[candidate];
      if (node.edges.size > maxEdges) continue;
      grid[row][col] = node;
      const next = getNextSpot(row, col, length);
      if (!next) {
        return true;
      }
      const newPieces = new Set(pieces);
      newPieces.delete(candidate);
      const nextCandidate = fillBlock(next.row, next.col, newPieces);
      if (nextCandidate) return true;
    }
    return false;
  };
  fillBlock(0, 0, new Set(nodes));
  return grid;
}

function getTransformed(grid: ReturnType<typeof solveGrid>) {
  const length = grid.length;
  const idLocations: [number, number][] = [];
  grid.forEach((row, r) => {
    row.forEach((node, c) => {
      if (node?.label === '1') {
        idLocations[0] = [r, c];
      }
      if (node?.label === '2') {
        idLocations[1] = [r, c];
      }
      if (node?.label === '3') {
        idLocations[2] = [r, c];
      }
      if ((node?.label === '7' && length == 3) || node?.label === '2026') {
        idLocations[3] = [r, c];
      }
    });
  });
  const targets: [number, number][] =
    length === 3
      ? [
          [11, 20],
          [10, 22],
          [12, 20],
        ]
      : [
          [47, 30],
          [29, 59],
          [56, 35],
        ];
  const deltax1 = idLocations[1][0] - idLocations[0][0];
  const deltay1 = idLocations[1][1] - idLocations[0][1];
  const deltax2 = idLocations[2][0] - idLocations[0][0];
  const deltay2 = idLocations[2][1] - idLocations[0][1];

  const deltaX1 = targets[1][0] - targets[0][0];
  const deltaY1 = targets[1][1] - targets[0][1];
  const deltaX2 = targets[2][0] - targets[0][0];
  const deltaY2 = targets[2][1] - targets[0][1];

  const determinate = deltax1 * deltay2 - deltax2 * deltay1;

  const a = (deltaX1 * deltay2 - deltaX2 * deltay1) / determinate;
  const b = (deltax1 * deltaX2 - deltax2 * deltaX1) / determinate;
  const c = (deltaY1 * deltay2 - deltaY2 * deltay1) / determinate;
  const d = (deltax1 * deltaY2 - deltax2 * deltaY1) / determinate;

  const translateX =
    targets[0][0] - (a * idLocations[0][0] + b * idLocations[0][1]);
  const translateY =
    targets[0][1] - (c * idLocations[0][0] + d * idLocations[0][1]);

  const transform = ([x, y]: [number, number]) => [
    a * x + b * y + translateX,
    c * x + d * y + translateY,
  ];

  const transformedLocations = idLocations.map(transform);

  return transformedLocations.at(-1)?.join(',') ?? '??';
}

function both(input: string): [string, string] {
  const map = parseInput(input);
  const grid = solveGrid(map);
  const mid = Math.floor(grid.length / 2);
  const part1 = grid[mid][mid]?.label ?? '?';
  const part2 = getTransformed(grid);
  return [part1, part2];
}

type Node = {
  label: string;
  edges: Set<string>;
};

function parseInput(input: String) {
  const map: Record<string, Node> = {};
  input
    .trim()
    .split(/\s+/)
    .forEach((s) => {
      const [label, edgeString] = s.split('-');
      const edges = edgeString.split(',');
      if (!map[label]) map[label] = { label, edges: new Set() };
      edges.forEach((edge) => {
        if (!map[edge]) map[edge] = { label: edge, edges: new Set() };
        map[label].edges.add(map[edge].label);
        map[edge].edges.add(map[label].label);
      });
    });
  return map;
}
