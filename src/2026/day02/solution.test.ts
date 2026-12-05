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

test('part 1 input', async () => {
  const { default: input } = await import('./input.txt');
  expect(part1(input)).toBe(3485);
});

const part2Examples = [
  ['rybryb', 32],
  ['vrvbvg', 33],
  ['groovyyoyo', 55],
  ['roygbvroygbvroygbv', 103],
] as const;

for (const [program, distance] of part2Examples) {
  test(`part 2 example: ${program}`, () => {
    expect(part2(program)).toBe(distance);
  });
}

test('part 2 input', async () => {
  const { default: input } = await import('./input.txt');
  // Replace 0 with the accepted Part 2 answer.
  expect(part2(input)).toBe(6013);
});
