import readInput from './read-input.ts';

import { day2 } from './2026/day-2.ts';
const input = readInput('2026', '2');

Deno.bench({
  name: '2026 day 2',
  fn() {
    day2.both!(input);
  },
});
