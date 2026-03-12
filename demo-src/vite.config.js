import {defineConfig} from 'vite';
import handlebars from 'vite-plugin-handlebars';
import {resolve} from 'path';
import {readdirSync} from 'fs';

/**
 * Recursively collect all HTML files under a directory.
 */
function collectHtmlFiles(dir, base, result = {}) {
  for (const entry of readdirSync(dir, {withFileTypes: true})) {
    if (['partials', 'node_modules', 'dist', 'public'].includes(entry.name)) continue;
    const fullPath = resolve(dir, entry.name);
    if (entry.isDirectory()) {
      collectHtmlFiles(fullPath, base, result);
    } else if (entry.name.endsWith('.html')) {
      const rel = fullPath.replace(base + '/', '').replace(base + '\\', '');
      const key = rel.replace(/[\\/]/g, '-').replace('.html', '') || 'index';
      result[key] = fullPath;
    }
  }
  return result;
}

const pagesDir = resolve(__dirname, 'pages');
const htmlFiles = collectHtmlFiles(pagesDir, pagesDir);

/**
 * Protect inline style attributes from Vite's CSS proxy (parse5 workaround).
 * Vite tries to process style="..." with url() as CSS modules, causing build errors.
 */
function protectInlineStyles() {
  const fileAttrs = new Map();
  return [
    {
      name: 'protect-inline-styles:pre',
      transformIndexHtml: {
        order: 'pre',
        handler(html, {filename}) {
          const attrs = [];
          const result = html.replace(/\sstyle="([^"]*url\([^)]*\)[^"]*)"/g, (match) => {
            attrs.push(match);
            return ` data-protected-style="${attrs.length - 1}"`;
          });
          if (attrs.length) fileAttrs.set(filename, attrs);
          return result;
        },
      },
    },
    {
      name: 'protect-inline-styles:post',
      transformIndexHtml: {
        order: 'post',
        handler(html, {filename}) {
          const attrs = fileAttrs.get(filename);
          if (!attrs) return html;
          const result = html.replace(/ data-protected-style="(\d+)"/g, (_, i) => attrs[parseInt(i)]);
          fileAttrs.delete(filename);
          return result;
        },
      },
    },
  ];
}

export default defineConfig({
  root: './pages',
  base: './',
  publicDir: '../public',
  plugins: [
    handlebars({
      partialDirectory: resolve(__dirname, 'partials'),
    }),
    ...protectInlineStyles(),
  ],
  build: {
    rollupOptions: {
      input: htmlFiles,
    },
    outDir: '../../docs/demo',
    emptyOutDir: true,
  },
});
