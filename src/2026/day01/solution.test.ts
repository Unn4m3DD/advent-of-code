import { expect, test } from 'vitest';
import example from './example.txt';
import input from './input.txt';
import { part1, part2 } from './solution.ts';

test('part 1 example', () => expect(part1(example)).toBe(186276));
test('part 1 input', () => expect(part1(input)).toBe(50516100));

test('part 2 example', () => expect(part2(example)).toBe(193050));
test('part 2 input', () => expect(part2(input)).toBe(65444400));
