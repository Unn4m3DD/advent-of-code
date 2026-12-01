import assert from 'node:assert/strict';
import { test } from 'node:test';
import example from './example.txt';
import { part1, part2 } from './solution.ts';

// Remove .skip when your solution is ready to check.
test.skip('part 1 example', () => assert.equal(part1(example), 186276));
// Replace 0 with the part 2 example answer when unlocked, then remove .skip.
test.skip('part 2 example', () => assert.equal(part2(example), 0));
