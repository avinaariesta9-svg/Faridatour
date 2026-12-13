import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'url';
import { defineConfig, type Plugin } from 'vite';

function spaAdminEntryFallback(): Plugin {
  const rootDir = fileURLToPath(new URL('.', import.meta.url));
  return {
    name: 'spa-admin-entry-fallback',
    closeBundle() {
      const distDir = path.join(rootDir, 'dist');
      const indexHtmlPath = path.join(distDir, 'index.html');
      if (!fs.existsSync(indexHtmlPath)) return;

      const adminDir = path.join(distDir, 'admin');
      fs.mkdirSync(adminDir, { recursive: true });
      fs.copyFileSync(indexHtmlPath, path.join(adminDir, 'index.html'));
      fs.copyFileSync(indexHtmlPath, path.join(distDir, '404.html'));
    },
  };
}

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss(), spaAdminEntryFallback()],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('.', import.meta.url)),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
