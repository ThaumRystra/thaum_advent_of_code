import readInput from './read-input.ts';

import { day4 } from './2026/day-4.ts';
const input = readInput('2026', '4');

Deno.bench({
  name: '2026 day 4',
  fn() {
    day4.both!(input);
  },
});
