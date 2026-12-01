import assert from 'node:assert/strict';
import { test } from 'node:test';
import example from './example.txt';
import input from './input.txt';
import { part1, part2 } from './solution.ts';

test('part 1 example', () => assert.equal(part1(example), 186276));
test('part 1 input', () => assert.equal(part1(input), 50516100));

test('part 2 example', () => assert.equal(part2(example), 193050));
test('part 2 input', () => assert.equal(part2(input), 65444400));
