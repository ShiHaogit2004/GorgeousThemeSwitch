import { build } from 'esbuild';
import { copyFileSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(fileURLToPath(import.meta.url));
const out = resolve(root, 'dist');
mkdirSync(out, { recursive: true });

const common = { bundle: true, target: ['es2019'], legalComments: 'none' };

await build({
  ...common,
  entryPoints: [resolve(root, 'src/browser.js')],
  outfile: resolve(out, 'gts.iife.js'),
  format: 'iife',
  minify: true,
});

await build({
  ...common,
  entryPoints: [resolve(root, 'src/core/index.js')],
  outfile: resolve(out, 'gts.esm.js'),
  format: 'esm',
});

await build({
  ...common,
  entryPoints: [resolve(root, 'src/core/index.js')],
  outfile: resolve(out, 'gts.cjs'),
  format: 'cjs',
});

await build({
  ...common,
  entryPoints: [resolve(root, 'src/react/index.js')],
  outfile: resolve(out, 'react.js'),
  format: 'esm',
  external: ['react', 'react-dom'],
});

await build({
  ...common,
  entryPoints: [resolve(root, 'src/react/index.js')],
  outfile: resolve(out, 'react.cjs'),
  format: 'cjs',
  external: ['react', 'react-dom'],
});

await build({
  ...common,
  entryPoints: [resolve(root, 'src/vue/index.js')],
  outfile: resolve(out, 'vue.js'),
  format: 'esm',
  external: ['vue'],
});

await build({
  ...common,
  entryPoints: [resolve(root, 'src/vue/index.js')],
  outfile: resolve(out, 'vue.cjs'),
  format: 'cjs',
  external: ['vue'],
});

copyFileSync(resolve(root, 'src/core/gts-core.css'), resolve(out, 'gts.css'));
console.log('Built dist/gts.iife.js, gts.esm.js, gts.cjs, react.js, react.cjs, vue.js, vue.cjs, gts.css');
