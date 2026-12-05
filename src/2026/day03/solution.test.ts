import { expect, test } from 'vitest';
import { part1, part2 } from './solution.ts';

test('part 1 example 1 (1 square)', async () => {
  const { default: example } = await import('./example.txt');
  expect(part1(example)).toBe(1);
});

const part1Examples = [
  [`.#..#
.....
.....
.#..#
.....`, 1],
  [`.....
.....
.##..
.##..
.....`, 1],
  [`#.###
.##.#
##.##
.#.#.
.##.#`, 1],
  [`#..#
.##.
.##.
#..#`, 2],
  [`#...#
.....
..#.#
.....
#.#.#`, 2],
  [`#...#..
.......
..#...#
.......
#...#..
.......
..#...#`, 2],
  [`.##..
.##.#
.....
#.##.
..##.`, 2],
  [`#.#.#
.....
#.#.#
.....
#.#.#`, 5],
  [`#####
#####
#####
#####
#####`, 30],
] as const;

for (const [index, [grid, expected]] of part1Examples.entries()) {
  test(`part 1 example ${index + 2} (${expected} ${expected === 1 ? 'square' : 'squares'})`, () => {
    expect(part1(grid)).toBe(expected);
  });
}

test('part 1 input', async () => {
  const { default: input } = await import('./input.txt');
  expect(part1(input)).toBe(349);
});

test('part 2 example 1 (1 square)', async () => {
  const { default: example } = await import('./example.txt');
  expect(part2(example)).toBe(1);
});

const part2Examples = [
  [`.#...
....#
.....
#....
...#.`, 1],
  [`..#..
.....
#...#
.....
..#..`, 1],
  [`....#..
.......
#......
.......
......#
.......
..#....`, 1],
  [`#..#..#
.......
.......
#..#..#
.......
.......
#..#..#`, 6],
  [`..#....
....#..
.#....#
...#...
#....#.
..#....
....#..`, 6],
  [`#.###
.##.#
##.##
.#.#.
.##.#`, 5],
  [`#######
#######
#######
#######
#######
#######
#######`, 196],
] as const;

for (const [index, [grid, expected]] of part2Examples.entries()) {
  test(`part 2 example ${index + 2} (${expected} ${expected === 1 ? 'square' : 'squares'})`, () => {
    expect(part2(grid)).toBe(expected);
  });
}

test('part 2 input', async () => {
  const { default: input } = await import('./input.txt');
  // Replace 0 with the accepted Part 2 answer.
  expect(part2(input)).toBe(1862);
});
