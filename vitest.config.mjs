import { defineConfig } from 'vitest/config';
import { textModuleSource } from './scripts/text-loader.mjs';

export default defineConfig({
  plugins: [{
    name: 'puzzle-input-text',
    enforce: 'pre',
    load(id) {
      if (id.endsWith('.txt')) return textModuleSource(id);
    },
  }],
});
