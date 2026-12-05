import { readFile } from 'node:fs/promises';

// Remove only the final line ending when exporting a text file as a string.
export async function textModuleSource(file) {
  const text = (await readFile(file, 'utf8')).replace(/\r?\n$/, '');
  return `export default ${JSON.stringify(text)};`;
}

export async function load(url, context, nextLoad) {
  const file = new URL(url);
  if (file.pathname.endsWith('.txt')) {
    return { format: 'module', source: await textModuleSource(file), shortCircuit: true };
  }
  return nextLoad(url, context);
}
