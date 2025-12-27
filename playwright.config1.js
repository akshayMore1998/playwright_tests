// @ts-check
import { defineConfig, devices } from '@playwright/test';
import { trace } from 'node:console';


export default defineConfig({

  testDir: './tests',
  timeout: 70 * 1000,
  expect: {
    timeout: 7000
  },
  retries:1,
  reporter: 'html',
  projects: [
    {
      name: "safari",
      use: {
        browserName: 'firefox',
        headless: false,
        screenshot: 'on',
        trace: 'on'
        // viewport:{width:720,height:720}
      }
    },
     {
      name: "chrome",
      use: {
        browserName: 'chromium',
        headless: false,
        screenshot: 'off',
        trace: 'on',
        viewport:{width:720,height:720}
      }
    },
     {
      name: "webkit",
      use: {
        browserName: 'webkit',
        headless: false,
        screenshot: 'off',
        trace: 'on',
        ...devices['iPhone 11 Pro Max'],
        ignoreHTTPSErrors:true,
        permissions:['geoloaction']
      }
    }
  ],
  use: {
    browserName: 'webkit',
    headless: false,
    screenshot: 'on',
    trace: 'on',
    ...devices['iphone 11']
  },
});


