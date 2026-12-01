import { readFile } from 'node:fs/promises';

// Turn text files into string exports without trimming or changing whitespace.
export async function load(url, context, nextLoad) {
  if (new URL(url).pathname.endsWith('.txt')) {
    const text = await readFile(new URL(url), 'utf8');
    return { format: 'module', source: `export default ${JSON.stringify(text)};`, shortCircuit: true };
  }
  return nextLoad(url, context);
}
