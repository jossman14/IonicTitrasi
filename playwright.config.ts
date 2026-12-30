import { defineConfig } from '@playwright/test';

const port = process.env['PORT'] || '41873';

export default defineConfig({
  testDir: 'e2e',
  workers: 1,
  reporter: 'list',
  use: {
    baseURL: `http://127.0.0.1:${port}`,
    viewport: { width: 375, height: 740 },
  },
  // Menguji hasil build produksi, jadi jalankan `npm run build` lebih dulu.
  webServer: {
    command: 'node scripts/serve.mjs',
    url: `http://127.0.0.1:${port}`,
    env: { PORT: port },
    reuseExistingServer: false,
  },
});
