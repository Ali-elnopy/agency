import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';

const orviaRoutesBanner = () => ({
  name: 'orvia-routes-banner',
  configureServer(server) {
    const _print = server.printUrls;
    server.printUrls = () => {
      _print();
      const port = server.config.server.port || 5173;
      const base = `http://localhost:${port}`;
      console.log(`  ➜  Landing Page:   ${base}/`);
      console.log(`  ➜  Client Portal:  ${base}/portal`);
      console.log(`  ➜  Agency System:  ${base}/system`);
    };
  },
});

// https://vite.dev/config/
export default defineConfig({
  // Relative asset URLs + a single inlined index.html so `dist/index.html`
  // can be opened directly from disk (file://) with no server.
  base: './',
  plugins: [react(), viteSingleFile(), orviaRoutesBanner()],
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:5001',
        changeOrigin: true,
      },
    },
  },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/test/setup.js',
    css: false,
    restoreMocks: true,
  },
});
