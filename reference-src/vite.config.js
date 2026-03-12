import {defineConfig} from 'vite';
import handlebars from 'vite-plugin-handlebars';
import {resolve} from 'path';
import {readdirSync, statSync} from 'fs';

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
 * Protect <pre> and <code> blocks from Vite's strict HTML parser (parse5).
 * Code blocks containing raw syntax (<%= %>, &lt; &gt; etc.) cause parse errors.
 */
function protectCodeBlocks() {
  const fileBlocks = new Map();
  return [
    {
      name: 'protect-code-blocks:pre',
      transformIndexHtml: {
        order: 'pre',
        handler(html, {filename}) {
          const blocks = [];
          const replacer = match => {
            blocks.push(match);
            return `<meta name="cb" data-i="${blocks.length - 1}">`;
          };
          // First protect <pre> blocks (may contain nested <code>)
          let result = html.replace(/<pre\b[^>]*>[\s\S]*?<\/pre>/g, replacer);
          // Then protect remaining <code> blocks
          result = result.replace(/<code\b[^>]*>[\s\S]*?<\/code>/g, replacer);
          if (blocks.length) fileBlocks.set(filename, blocks);
          return result;
        },
      },
    },
    {
      name: 'protect-code-blocks:post',
      transformIndexHtml: {
        order: 'post',
        handler(html, {filename}) {
          const blocks = fileBlocks.get(filename);
          if (!blocks) return html;
          const result = html.replace(/<meta name="cb" data-i="(\d+)">/g, (_, i) => blocks[parseInt(i)]);
          fileBlocks.delete(filename);
          return result;
        },
      },
    },
  ];
}

/**
 * Rewrite relative paths (assets/, json/, extension/, etc.) to use correct
 * ../ prefix based on each page's directory depth.
 * e.g. extension/components/data-table.html (depth 2) →
 *   "assets/js/x.js" becomes "../../assets/js/x.js"
 */
function rewriteRelativePaths() {
  return {
    name: 'rewrite-relative-paths',
    transformIndexHtml: {
      order: 'post',
      handler(html, {filename}) {
        const root = resolve(__dirname, 'pages').replace(/\\/g, '/');
        const rel = filename.replace(/\\/g, '/').replace(root + '/', '');
        const depth = rel.split(/[\\/]/).length - 1;
        if (depth === 0) return html;
        const prefix = '../'.repeat(depth);
        const dirs = 'assets|json|extension|base|charts|editors|forms|general|getting-started|icons';
        const pattern = new RegExp(`((?:href|src|content|value)=")((?:${dirs})\\/|(?:changelog|index)\\.html)`, 'g');
        return html
          .replace(pattern, `$1${prefix}$2`)
          .replace(/var hostUrl = "assets\/"/g, `var hostUrl = "${prefix}assets/"`)
          .replace(/(url:\s*'|default:\s*'|current:\s*'|return\s*')(assets\/|json\/)/g, `$1${prefix}$2`);
      },
    },
  };
}

export default defineConfig({
  root: './pages',
  base: './',
  publicDir: '../public',
  plugins: [
    handlebars({
      partialDirectory: resolve(__dirname, 'partials'),
    }),
    ...protectCodeBlocks(),
    rewriteRelativePaths(),
  ],
  build: {
    rollupOptions: {
      input: htmlFiles,
    },
    outDir: '../../docs/reference',
    emptyOutDir: true,
  },
});
