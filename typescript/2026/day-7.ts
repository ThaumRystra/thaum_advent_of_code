import { Day } from '../structure-types.ts';
import { init } from 'dtk-z3-solver-deno-v2';

export const day7: Day = {
  '1': part1,
  '2': part2,
  both,
};

function part1(input: string): string {
  const constraints = parseInput(input);
  const graph: Constraint[] = [];
  const nodesByLabel: Record<string, Constraint> = {};
  for (const constraint of constraints) {
    nodesByLabel[constraint.label] = constraint;
    graph.push(constraint);
  }
  const solveNode = (node: Constraint) => {
    if (!node) throw 'expected node, got ' + node;
    for (const dep of node.deps) {
      solveNode(nodesByLabel[dep]);
    }
    if (node.type === 'at') {
      return;
    }
    if (node.type === 'between') {
      const left = nodesByLabel[node.left];
      const right = nodesByLabel[node.right];
      node.x = Math.floor((left.x! + right.x!) / 2);
      node.y = Math.floor((left.y! + right.y!) / 2);
    }
    if (node.type === 'from') {
      const from = nodesByLabel[node.fromLabel];
      node.x = from.x! + node.deltaX;
      node.y = from.y! + node.deltaY;
    }
  };
  const shovel = nodesByLabel['SHOVEL'];
  solveNode(shovel);

  return `${shovel.x},${shovel.y}`;
}

const { Context } = await init();
// @ts-expect-error Z3 types aren't working
const { Solver, Real } = new Context('main');

async function part2(input: string): Promise<string> {
  const constraints = parseInput(input);

  const makeCoords = (label: string) => [
    Real.const(label + ':x'),
    Real.const(label + ':y'),
  ];
  const target = 'X';

  const solver = new Solver();
  for (const constraint of constraints) {
    const [x, y] = makeCoords(constraint.label);
    if (constraint.type === 'at') {
      solver.add(x.eq(constraint.x));
      solver.add(y.eq(constraint.y));
    } else if (constraint.type === 'from') {
      const [xFrom, yFrom] = makeCoords(constraint.fromLabel);
      solver.add(x.eq(xFrom.add(constraint.deltaX)));
      solver.add(y.eq(yFrom.add(constraint.deltaY)));
    } else if (constraint.type === 'between') {
      const [leftX, leftY] = makeCoords(constraint.left);
      const [rightX, rightY] = makeCoords(constraint.right);
      solver.add(x.mul(2).eq(leftX.add(rightX)));
      solver.add(y.mul(2).eq(leftY.add(rightY)));
    }
  }
  const status = await solver.check();

  if (status === 'sat') {
    const model = solver.model();
    console.log('Solution found:');
    const [x, y] = makeCoords(target);
    return `${model.eval(x).toString()},${model.eval(y).toString()}`;
  } else {
    throw 'No solution exists';
  }
}

function both(_input: string): [string, string] {
  return ['', ''];
}

type Constraint = {
  label: string;
  x?: number;
  y?: number;
  deps: string[];
} & (
  | { type: 'at'; x: number; y: number }
  | { type: 'from'; deltaX: number; deltaY: number; fromLabel: string }
  | { type: 'between'; left: string; right: string }
  | { type: 'line' | 'backLine'; first: string; second: string }
);

function parseInput(input: string): Constraint[] {
  return input
    .trim()
    .split(/\r?\n|\r/)
    .flatMap((line) => {
      line = line.trim();
      const matchAt = line.match(/(\w+) is at (\d+),(\d+)/);
      if (matchAt) {
        const [_str, label, x, y] = matchAt;
        return {
          label,
          x: Number.parseInt(x),
          y: Number.parseInt(y),
          type: 'at' as const,
          deps: [],
        };
      }
      const matchFrom = line.match(/(\w+) is \+?(-?\d+),\+?(-?\d+) from (\w+)/);
      if (matchFrom) {
        const [_str, label, x, y, fromLabel] = matchFrom;
        return {
          label,
          deltaX: Number.parseInt(x),
          deltaY: Number.parseInt(y),
          fromLabel,
          type: 'from' as const,
          deps: [fromLabel],
        };
      }
      const matchBetween = line.match(/(\w+) is between (\w+) and (\w+)/);
      if (matchBetween) {
        const [_str, label, left, right] = matchBetween;
        return {
          label,
          left,
          right,
          type: 'between' as const,
          deps: [left, right],
        };
      }
      throw new Error('Not matched ' + line);
    });
}
