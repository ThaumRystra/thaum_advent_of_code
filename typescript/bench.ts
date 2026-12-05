import readInput from './read-input.ts';

import { day5 } from './2026/day-5.ts';
const input = readInput('2026', '5');

Deno.bench({
  name: '2026 day 5',
  fn() {
    day5.both!(input);
  },
});
