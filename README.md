# Advent of Code — TypeScript

My Advent of Code solutions. Node.js 20.19+ and npm; no runtime dependencies beyond the TypeScript runner.

```sh
npm install
npm run day -- 1 --example
npm run day -- 1
npm run day -- 1 --part 1
npm run check
```

Implement `part1(input)` and `part2(input)` in `src/2026/day01/solution.ts`. Each receives the input as a string with one final line ending removed. All other whitespace is preserved. Nothing solves or submits answers automatically.

## Text imports

The included Node loader makes `.txt` files importable as strings; the npm commands register it automatically:

```ts
import example from './example.txt';
const lines = example.split(/\r?\n/);
```

## Add a day

```sh
npm run new -- 2
npm run new -- 1 --year 2025
npm run day -- 1 --year 2025 --example
```

This creates `solution.ts`, `solution.test.ts`, `example.txt`, and `input.txt`. Existing days are never overwritten. The default year is 2026; use `--year` for other years.

For each new day, copy the puzzle's sample into `example.txt` and your personal input into `input.txt`. Save both files without a final newline.

## Tests

`npm test` runs the puzzle tests once with Vitest. New days start with four tests, one for each combination of puzzle part and input type (example or personal). New cases fail until you implement the solutions and fill in the expected answers. `npm run check` also checks TypeScript.
