/**
 * Build script for race-widget using esbuild.
 * Produces:
 *   dist/race-widget.js      — IIFE bundle (drop-in <script> tag)
 *   dist/race-widget.esm.js  — ES module (import in Next.js / bundlers)
 */
import { build } from 'esbuild';
import { argv } from 'process';

const watch = argv.includes('--watch');

const shared = {
  entryPoints: ['src/index.js'],
  bundle: true,
  minify: !watch,
  sourcemap: watch,
  target: ['es2017', 'chrome80', 'firefox80', 'safari14'],
};

await build({
  ...shared,
  format: 'iife',
  globalName: 'RaceWidget',
  outfile: 'dist/race-widget.js',
});

await build({
  ...shared,
  format: 'esm',
  outfile: 'dist/race-widget.esm.js',
});

console.log('✅ race-widget built → dist/');
