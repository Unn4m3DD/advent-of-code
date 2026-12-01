import { mkdir, writeFile } from 'node:fs/promises';
import { puzzleArgs } from './args.ts';

try {
  const { day, year } = puzzleArgs(process.argv.slice(2));
  const dir = new URL(`../src/${year}/day${day}/`, import.meta.url);
  await mkdir(new URL(`../src/${year}/`, import.meta.url), { recursive: true });
  // Refuse to overwrite an existing day's solutions or inputs.
  await mkdir(dir);
  await writeFile(new URL('solution.ts', dir), `export function part1(input: string): number | string | bigint | undefined {
  // TODO: solve part 1. Input is the original text, including its trailing newline.
  return undefined;
}

export function part2(input: string): number | string | bigint | undefined {
  // TODO: solve part 2.
  return undefined;
}
`);
  await writeFile(new URL('solution.test.ts', dir), `import assert from 'node:assert/strict';
import { test } from 'node:test';
import example from './example.txt';
import { part1, part2 } from './solution.ts';

// Replace the expected answers and remove .skip as you implement each part.
test.skip('part 1 example', () => assert.equal(part1(example), 0));
test.skip('part 2 example', () => assert.equal(part2(example), 0));
`);
  await writeFile(new URL('input.txt', dir), '');
  await writeFile(new URL('example.txt', dir), '');
  console.log(`Created src/${year}/day${day}. Add your inputs, then npm run day -- ${Number(day)} --year ${year} --example`);
} catch (error) {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
}
