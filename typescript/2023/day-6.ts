import readInput from '../read-input.ts';
import { Day } from '../structure-types.ts';

export const day6: Day = {
  '1': part1,
  '2': part2,
};

function part1(): number {
  const input = readInput(2023, 6);
  const races = parseInputPart1(input);
  return races.reduce((runningTotal, race) => {
    const waysToWin = solve(race);
    return runningTotal * waysToWin;
  }, 1);
}

function part2(): number {
  const input = readInput(2023, 6);
  const race = parseInputPart2(input);
  return solve(race);
}

function parseInputPart1(input: string) {
  const [timeRow, distanceRow] = input.split('\n');
  const [_time, ...times] = timeRow.split(/\s+/);
  const [_distance, ...distances] = distanceRow.split(/\s+/);
  return times.map((t, i) => ({
    time: Number.parseInt(t),
    distance: Number.parseInt(distances[i]),
  }));
}

function parseInputPart2(input: string) {
  const [timeRow, distanceRow] = input.split('\n');
  const [_time, ...times] = timeRow.split(/\s+/);
  const [_distance, ...distances] = distanceRow.split(/\s+/);
  return {
    time: Number.parseInt(times.join('')),
    distance: Number.parseInt(distances.join('')),
  };
}

function solve(race: { time: number; distance: number }) {
  const solution1 =
    (-race.time + Math.sqrt(race.time ** 2 - 4 * race.distance)) / -2;
  const solution2 =
    (-race.time - Math.sqrt(race.time ** 2 - 4 * race.distance)) / -2;
  const waysToWin = Math.ceil(solution2) - Math.floor(solution1) - 1;
  return waysToWin;
}
