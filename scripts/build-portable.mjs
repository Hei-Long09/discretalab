import { build } from 'vite';
import { mkdir, readFile, writeFile } from 'node:fs/promises';

// Compile the same React application into one HTML file for file:// opening.
const result = await build({
  build: {
    write: false,
    assetsInlineLimit: Number.MAX_SAFE_INTEGER,
    cssCodeSplit: false,
    rollupOptions: { output: { inlineDynamicImports: true } },
    chunkSizeWarningLimit: 2000,
  },
});
const output = (Array.isArray(result) ? result[0] : result).output;
const page = output.find(item => item.fileName === 'index.html');
if (!page || page.type !== 'asset') throw new Error('No se generó index.html.');
let html = String(page.source);
// Prevent the source entry's local-file redirect from being copied into itself.
html = html.replace(/<!-- local-entry-start -->[\s\S]*?<!-- local-entry-end -->/g, '');
for (const item of output) {
  if (item.type === 'chunk') {
    const escaped = item.fileName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const tag = new RegExp(`<script\\b[^>]*\\bsrc="(?:\\./|/)?${escaped}"[^>]*><\\/script>`, 'g');
    html = html.replace(tag, () => `<script type="module">${item.code.replace(/<\/script/gi, '<\\/script')}</script>`);
  } else if (item.fileName.endsWith('.css')) {
    const escaped = item.fileName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const tag = new RegExp(`<link\\b[^>]*\\bhref="(?:\\./|/)?${escaped}"[^>]*>`, 'g');
    html = html.replace(tag, () => `<style>${String(item.source)}</style>`);
  }
}
const favicon = await readFile(new URL('../public/favicon.svg', import.meta.url), 'utf8');
html = html.replace('./favicon.svg', `data:image/svg+xml,${encodeURIComponent(favicon)}`);
const styles = [...html.matchAll(/<style>([\s\S]*?)<\/style>/g)].map(match => match[1]).join('\n');
if (/<script\b[^>]*\bsrc=|<link\b[^>]*\brel="stylesheet"/i.test(html) || /url\((?!["']?data:)/i.test(styles)) {
  throw new Error('La versión portátil todavía contiene dependencias de archivos externos.');
}
await mkdir('dist-portable', { recursive: true });
await writeFile('dist-portable/index.html', html);
console.log(`Versión autónoma: dist-portable/index.html (${(Buffer.byteLength(html) / 1024 / 1024).toFixed(2)} MB)`);
