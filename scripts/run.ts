import { puzzleArgs } from './args.ts';

try {
  const { day, year, example, part } = puzzleArgs(process.argv.slice(2));
  const dir = new URL(`../src/${year}/day${day}/`, import.meta.url);
  const solution = await import(new URL('solution.ts', dir).href);
  const { default: input } = await import(new URL(example ? 'example.txt' : 'input.txt', dir).href);
  console.log(`${year} Day ${Number(day)} (${example ? 'example' : 'real input'})`);
  for (const p of part ? [part] : ['1', '2']) {
    const start = performance.now();
    const result = await solution[`part${p}`](input);
    console.log(`Part ${p}: ${result === undefined ? 'TODO' : String(result)} (${(performance.now() - start).toFixed(2)} ms)`);
  }
} catch (error) {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
}
