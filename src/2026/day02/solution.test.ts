import { expect, test } from 'vitest';
import { part1, part2 } from './solution.ts';

test('part 1 example: obbvb', async () => {
  const { default: example } = await import('./example.txt');
  expect(part1(example)).toBe(16);
});

const part1Examples = [
  ['o', 1],
  ['r', 6],
  ['roygbv', 11],
  ['vbgyor', 30],
  ['vvvvvv', 35],
] as const;

for (const [program, distance] of part1Examples) {
  test(`part 1 example: ${program}`, () => {
    expect(part1(program)).toBe(distance);
  });
}

// Replace each placeholder 0 with the expected answer.
test('part 1 input', async () => {
  const { default: input } = await import('./input.txt');
  expect(part1(input)).toBe(0);
});

test('part 2 example', async () => {
  const { default: example } = await import('./example.txt');
  expect(part2(example)).toBe(0);
});

test('part 2 input', async () => {
  const { default: input } = await import('./input.txt');
  expect(part2(input)).toBe(0);
});
