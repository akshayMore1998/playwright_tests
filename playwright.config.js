// @ts-check
import { defineConfig, devices } from '@playwright/test';
import { trace } from 'node:console';


export default defineConfig({

  testDir: './tests',
  timeout: 70 *1000,
  workers:5,
  expect:{
    timeout:7000
  },
  reporter: 'html',
  use: {
      browserName: 'webkit',
      headless: false,
      screenshot: 'on',
      trace:  'on'
  },
});


