import { readFile } from 'node:fs/promises';

// Remove only the final line ending when exporting a text file as a string.
export async function load(url, context, nextLoad) {
  if (new URL(url).pathname.endsWith('.txt')) {
    const text = (await readFile(new URL(url), 'utf8')).replace(/\r?\n$/, '');
    return { format: 'module', source: `export default ${JSON.stringify(text)};`, shortCircuit: true };
  }
  return nextLoad(url, context);
}
