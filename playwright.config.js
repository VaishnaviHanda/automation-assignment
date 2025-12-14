const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  timeout: 60000,
  retries: 0,
  reporter: 'html',

  use: {
    browserName: 'chromium',   // ✅ Playwright Chromium
    headless: false,
    ignoreHTTPSErrors: true,

    launchOptions: {
      args: [
        '--disable-gpu',       // ✅ FIX GPU CRASH
        '--disable-http2',     // ✅ Avoid HTTP2 issues
      ],
    },

    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
});
