// @ts-check
const { defineConfig, devices } = require('@playwright/test');
const { worker } = require('node:cluster');
const { trace } = require('node:console');

/**
 * @see https://playwright.dev/docs/test-configuration
 */
const config = {
  testDir: './tests',
  retries: 1,
  timeout: 30 * 1000,
  workers: 2,

  expect: {
    timeout: 40 * 1000,
  },
  reporter: 'html',
   projects: [
    {
      name: 'chromium execution',
      use: {

    browserName:'chromium',
    headless: false,
    screenshot: 'only-on-failure',
       video: 'retain-on-failure', 
       trace: 'on-first-retry',
    },
    },
    { 
      name: 'firefox execution',
 use: {

    browserName:'webkit',
    headless: false,
    screenshot: 'only-on-failure'
    }
    }
  ]
}

module.exports = config;
