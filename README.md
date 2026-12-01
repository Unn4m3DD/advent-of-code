# Advent of Code — TypeScript

My Advent of Code solutions. Node.js 20.19+ and npm; no runtime dependencies beyond the TypeScript runner.

```sh
npm install
npm run day -- 1 --example
npm run day -- 1
npm run day -- 1 --part 1
npm run check
```

Implement `part1(input)` and `part2(input)` in `src/2026/day01/solution.ts`. Each receives the input as a string, with whitespace preserved. Nothing solves or submits answers automatically.

## Text imports

The included Node loader makes `.txt` files importable as strings; the npm commands register it automatically:

```ts
import example from './example.txt';
// Split or trim only as the puzzle requires.
const lines = example.trimEnd().split(/\r?\n/);
```

## Add a day

```sh
npm run new -- 2
npm run new -- 1 --year 2025
npm run day -- 1 --year 2025 --example
```

This creates `solution.ts`, `solution.test.ts`, `example.txt`, and `input.txt`. Existing days are never overwritten. The default year is 2026; use `--year` for other years.

Copy the puzzle's sample into `example.txt` and your personal input into `input.txt`. The local Day 1 files were populated during initial setup. Inputs and examples are ignored by Git, so a fresh clone must recreate those text files before running or testing. This keeps puzzle data out of the public repository.

## Tests

`npm test` runs the example tests. They start skipped so you can work through the puzzle yourself. Replace expected values where needed and remove `.skip` when ready. Day 1 part 1 already has the published example answer. `npm run check` also checks TypeScript.
