import { Day } from '../structure-types.ts';

export const day7: Day = {
  '1': part1,
  '2': part2,
  both,
};

function part1(input: string): string {
  const clues = parseInput(input);
  const graph: DepNode[] = [];
  const nodesByLabel: Record<string, DepNode> = {};
  for (const clue of clues) {
    const node = {
      data: clue,
      deps:
        clue.type === 'at'
          ? []
          : clue.type === 'between'
            ? [clue.left, clue.right]
            : [clue.fromLabel],
    };
    nodesByLabel[clue.label] = node;
    graph.push(node);
  }
  const solveNode = (node: DepNode) => {
    if (!node) throw 'expected node, got ' + node;
    for (const dep of node.deps) {
      solveNode(nodesByLabel[dep]);
    }
    if (node.data.type === 'at') {
      return;
    }
    if (node.data.type === 'between') {
      const left = nodesByLabel[node.data.left].data;
      const right = nodesByLabel[node.data.right].data;
      node.data.x = Math.floor((left.x! + right.x!) / 2);
      node.data.y = Math.floor((left.y! + right.y!) / 2);
    }
    if (node.data.type === 'from') {
      const from = nodesByLabel[node.data.fromLabel].data;
      node.data.x = from.x! + node.data.deltaX;
      node.data.y = from.y! + node.data.deltaY;
    }
  };
  const shovel = nodesByLabel['SHOVEL'];
  solveNode(shovel);

  return `${shovel.data.x},${shovel.data.y}`;
}

function part2(input: string): string {
  const clues = parseInput(input);
  const graph: DepNode[] = [];
  const nodesByLabel: Record<string, DepNode> = {};
  for (const clue of clues) {
    const node = {
      data: clue,
      deps:
        clue.type === 'at'
          ? []
          : clue.type === 'between'
            ? [clue.left, clue.right]
            : [clue.fromLabel],
    };
    if (nodesByLabel[clue.label]) {
      // TODO if we try to add the same label twice, rotate the constraint until we find
      // a label that is not yet defined, 'from' gets inverted, 'between' gets rotated to a new
      // constraint called 'after' that takes two points and makes the third one such that a -> b -> c
      // is a straight line with equal gaps
      console.log(clue);
    }
    nodesByLabel[clue.label] = node;
    graph.push(node);
  }
  const missingDeps = new Set<string>();
  const solveNode = (node: DepNode) => {
    if (node.data.x && node.data.y) return;
    for (const dep of node.deps) {
      const depNode = nodesByLabel[dep];
      if (!depNode) {
        missingDeps.add(dep);
        continue;
      }
      solveNode(nodesByLabel[dep]);
    }
    if (node.data.type === 'at') {
      return;
    }
    if (node.data.type === 'between') {
      const left = nodesByLabel[node.data.left]?.data ?? { x: NaN, y: NaN };
      const right = nodesByLabel[node.data.right]?.data ?? { x: NaN, y: NaN };
      node.data.x = Math.floor((left.x! + right.x!) / 2);
      node.data.y = Math.floor((left.y! + right.y!) / 2);
    }
    if (node.data.type === 'from') {
      const from = nodesByLabel[node.data.fromLabel]?.data ?? {
        x: NaN,
        y: NaN,
      };
      node.data.x = from.x! + node.data.deltaX;
      node.data.y = from.y! + node.data.deltaY;
    }
  };

  let lowest;
  for (const node of graph) {
  }

  for (const node of graph) {
    if (node) solveNode(node);
    if (!Number.isNaN(node.data.x)) {
      // console.log(`${node.data.x},${node.data.y}`);
    }
  }
  console.log(missingDeps);

  return '';
}

function both(input: string): [string, string] {}

type DepNode = {
  data: NodeData;
  deps: string[];
};

type NodeData = ReturnType<typeof parseInput>[number];

function parseInput(input: string) {
  return input
    .trim()
    .split(/\r?\n|\r/)
    .flatMap((line) => {
      line = line.trim();
      const matchAt = line.match(/(\w+) is at (\d+),(\d+)/);
      if (matchAt) {
        const [str, label, x, y] = matchAt;
        return {
          label,
          x: Number.parseInt(x),
          y: Number.parseInt(y),
          type: 'at' as const,
        };
      }
      const matchFrom = line.match(/(\w+) is \+?(-?\d+),\+?(-?\d+) from (\w+)/);
      if (matchFrom) {
        const [str, label, x, y, fromLabel] = matchFrom;
        return {
          label,
          deltaX: Number.parseInt(x),
          deltaY: Number.parseInt(y),
          fromLabel,
          type: 'from' as const,
        };
      }
      const matchBetween = line.match(/(\w+) is between (\w+) and (\w+)/);
      if (matchBetween) {
        const [str, label, left, right] = matchBetween;
        return { label, left, right, type: 'between' as const };
      }
      throw new Error('Not matched ' + line);
    });
}
