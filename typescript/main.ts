import { year2023 } from './2023/index.ts';
import { year2024 } from './2024/index.ts';
import { year2025 } from './2025/index.ts';
import { year2026 } from './2026/index.ts';
import readInput from './read-input.ts';
import type { Year } from './structure-types.ts';
import { parseArgs } from 'node:util';

if (!import.meta.main) {
  throw new Error('Run this script with `deno run` or `node`');
}

const years: { [year: string]: Year } = {
  '2023': year2023,
  '2024': year2024,
  '2025': year2025,
  '2026': year2026,
};

const { values, positionals } = parseArgs({
  options: {
    example: {
      type: 'boolean',
      short: 'e',
      default: false,
    },
  },
  allowPositionals: true,
});
const { example } = values;

const [day, part = 'both', year = `${new Date().getFullYear()}`] =
  positionals as [string, '1' | '2' | 'both', string];

if (!years[year]) {
  throw new Error(`No year ${year} found`);
}

if (!years[year][day]) {
  throw new Error(`No day ${day} found in year ${year}`);
}

if (!years[year][day][part]) {
  throw new Error(`No part ${part} found in day ${day} of year ${year}`);
}

const input = readInput(year, day, example);

console.time('t');
const result = years[year][day][part](input);
console.timeEnd('t');

console.log(await result);
