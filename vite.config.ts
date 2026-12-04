import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
export default defineConfig({
  plugins: [react(), {
    name: 'strip-local-entry-redirect',
    apply: 'build',
    transformIndexHtml(html) {
      return html.replace(/<!-- local-entry-start -->[\s\S]*?<!-- local-entry-end -->/g, '');
    },
  }],
  base: './',
});
