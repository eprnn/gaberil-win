import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://gaberil.win',
  output: 'static',
  trailingSlash: 'always',
  // No inline styles and no scripts, so the page can run under a strict
  // Content-Security-Policy (public/_headers).
  build: { inlineStylesheets: 'never' },
  devToolbar: { enabled: false },
});
