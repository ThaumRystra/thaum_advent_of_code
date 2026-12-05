import { Day } from '../structure-types.ts';

export const day5: Day = {
  '1': part1,
  '2': part2,
  both,
};

function part1(input: string): number {
  const buttons = parseInput(input);
  const numbers = new Set([0]);
  for (let i = 0; i < buttons.length; i++) {
    for (let j = 0; j < buttons.length; j++) {
      for (let k = 0; k < buttons.length; k++) {
        let current = 0;
        current = buttons[i](current);
        current = buttons[j](current);
        current = buttons[k](current);
        numbers.add(current);
      }
    }
  }
  let sum = 0;
  numbers.forEach((num) => (sum += num));
  return sum;
}

function part2(input: string): number {
  const buttons = parseInput(input);
  const numbers = new Set([0]);
  const clickNextButtons = (current: number) => {
    for (const button of buttons) {
      let result = button(current);
      if (result.toString().length > 4) {
        result = current;
      }
      if (!numbers.has(result)) {
        numbers.add(result);
        clickNextButtons(result);
      }
    }
  };
  clickNextButtons(0);
  let sum = 0;
  numbers.forEach((num) => (sum += num));
  return sum;
}

function both(input: string): [number, number] {
  const buttons = parseInput(input);
  const numbers1 = new Set([0]);

  for (let i = 0; i < buttons.length; i++) {
    for (let j = 0; j < buttons.length; j++) {
      for (let k = 0; k < buttons.length; k++) {
        let current = 0;
        current = buttons[i](current);
        current = buttons[j](current);
        current = buttons[k](current);
        numbers1.add(current);
      }
    }
  }

  let part1 = 0;
  numbers1.forEach((num) => (part1 += num));

  const numbers = new Set([0]);
  const clickNextButtons = (current: number) => {
    for (const button of buttons) {
      let result = button(current);
      if (result.toString().length > 4) {
        result = current;
      }
      if (!numbers.has(result)) {
        numbers.add(result);
        clickNextButtons(result);
      }
    }
  };
  clickNextButtons(0);
  let part2 = 0;
  numbers.forEach((num) => (part2 += num));
  return [part1, part2];
}

function parseInput(input: String): ((current: number) => number)[] {
  return input
    .trim()
    .split(/\s+/)
    .map((s) => s.replace(/[\[\]]/g, ''))
    .map(parseButton);
}

const append = (num: number) => {
  const fn = (current: number) => {
    if (current === 0) return num;
    return Number.parseInt(`${current}${num}`);
  };
  Object.defineProperty(fn, 'name', { value: `${num}` });
  return fn;
};
const mul = (num: number) => {
  const fn = (current: number) => current * num;
  Object.defineProperty(fn, 'name', { value: `*${num}` });
  return fn;
};
const div = (num: number) => {
  const fn = (current: number) => Math.floor(current / num);
  Object.defineProperty(fn, 'name', { value: `/${num}` });
  return fn;
};
const replace = (a: number, b: number) => {
  const fn = (current: number) =>
    Number.parseInt(current.toString().replaceAll(a.toString(), b.toString()));
  Object.defineProperty(fn, 'name', { value: `${a} -> ${b}` });
  return fn;
};
const oct = (current: number) => Number.parseInt(current.toString(8));
const bksp = (current: number) =>
  Number.parseInt(current.toString().slice(0, -1) || '0');

function parseButton(button: string) {
  if (button[0] === '*') return mul(Number.parseInt(button.slice(1)));
  if (button[0] === '/') return div(Number.parseInt(button.slice(1)));
  if (button === 'oct') return oct;
  if (button === 'bksp') return bksp;
  const matchArrow = button.match(/(\d+)\-\>(\d+)/);
  if (matchArrow) {
    const [a, _arrow, b] = matchArrow;
    return replace(Number.parseInt(a), Number.parseInt(b));
  }
  return append(Number.parseInt(button));
}
