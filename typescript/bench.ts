import readInput from './read-input.ts';

const DAY = '8';

const day = (await import(`./2026/day-${DAY}.ts`))[`day${DAY}`];
const input = readInput('2026', DAY);

Deno.bench({
  name: `2026 day ${DAY}`,
  fn() {
    day.both!(input);
  },
});
