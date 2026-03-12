import typescript from 'rollup-plugin-typescript2';
import terser from '@rollup/plugin-terser';
import json from '@rollup/plugin-json';
import commonjs from '@rollup/plugin-commonjs';
import {nodeResolve} from '@rollup/plugin-node-resolve';
import postcss from 'rollup-plugin-postcss';
import copy from 'rollup-plugin-copy';
import {readFileSync} from 'fs';

const pkg = JSON.parse(readFileSync('./package.json', 'utf8'));

export default {
  // Libraries loaded via Metronic's plugins.bundle.js — exclude from the bundle.
  external: [
    'jquery',
    'sweetalert2',
    'clipboard',
    'daterangepicker',
  ],
  input: './src/index.ts',
  plugins: [
    // Compile TypeScript and emit declaration files to types/ (via tsconfig declarationDir).
    typescript({
      tsconfigDefaults: {compilerOptions: {}},
      tsconfig: 'tsconfig.json',
      tsconfigOverride: {compilerOptions: {}},
      useTsconfigDeclarationDir: true,
    }),
    // Minify output.
    terser(),
    // Allow importing JSON files.
    json(),
    // Convert CommonJS modules to ES modules.
    commonjs(),
    // Resolve bare module specifiers from node_modules.
    nodeResolve({
      mainFields: ['module', 'main'],
      browser: true,
    }),
    // Bundle and minify CSS imports.
    postcss({
      minimize: true,
    }),
    // Copy source maps required by bundled vendor libraries.
    copy({
      targets: [
        {src: 'src/assets/sourcemaps/toastr.js.map', dest: 'dist/sourcemaps/plugins/global/'},
        {src: 'src/assets/sourcemaps/pdfmake.min.js.map', dest: 'dist/sourcemaps/plugins/custom/datatables/'},
      ],
    }),
  ],
  output: [
    // ESM build — used by bundlers (e.g. Vite, webpack).
    {
      format: 'esm',
      file: pkg.module,
      globals: {
        jquery: '$',
      },
    },
    // UMD build — loaded directly via <script> tag in browsers.
    // The global name is derived from pkg.name: "metronic-extension" → "metronicExtension".
    {
      format: 'umd',
      file: pkg.browser,
      name: pkg.name
        .replace(/^.*\/|\.js$/g, '')
        .replace(/([-_][a-z])/g, (group) => group.toUpperCase().replace('-', '').replace('_', '')),
      globals: {
        jquery: '$',
      },
    },
  ],
  watch: {
    exclude: 'node_modules/**',
    include: 'src/**',
  },
};
