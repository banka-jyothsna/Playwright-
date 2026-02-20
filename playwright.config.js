// // @ts-check
// import { defineConfig, devices } from '@playwright/test';

// /**
//  * Read environment variables from file.
//  * https://github.com/motdotla/dotenv
//  */
// // import dotenv from 'dotenv';
// // import path from 'path';
// // dotenv.config({ path: path.resolve(__dirname, '.env') });

// /**
//  * @see https://playwright.dev/docs/test-configuration
//  */
// export default defineConfig({
//   testDir: './tests', 
//    timeout:40000,    // for every component, every step
//    expect:{      
//     timeout:40000,   // timeout exclusively for assertion 
//    },
   
//   use: {
    
//   },

//   /* Configure projects for major browsers */
//   // projects: [
//   //   {
//   //     name: 'chromium',
//   //     use: { ...devices['Desktop Chrome'] },
//   //   },

//   //   {
//   //     name: 'firefox',
//   //     use: { ...devices['Desktop Firefox'] },
//   //   },

//   //   {
//   //     name: 'webkit',
//   //     use: { ...devices['Desktop Safari'] },
//   //   },

//     /* Test against mobile viewports. */
//     // {
//     //   name: 'Mobile Chrome',
//     //   use: { ...devices['Pixel 5'] },
//     // },
//     // {
//     //   name: 'Mobile Safari',
//     //   use: { ...devices['iPhone 12'] },
//     // },

//     /* Test against branded browsers. */
//     // {
//     //   name: 'Microsoft Edge',
//     //   use: { ...devices['Desktop Edge'], channel: 'msedge' },
//     // },
//     // {
//     //   name: 'Google Chrome',
//     //   use: { ...devices['Desktop Chrome'], channel: 'chrome' },
//     // },
//  // ],

//   /* Run your local dev server before starting the tests */
//   // webServer: {
//   //   command: 'npm run start',
//   //   url: 'http://localhost:3000',
//   //   reuseExistingServer: !process.env.CI,
//   // },
// });

const { defineConfig } = require("@playwright/test");

module.exports = defineConfig({
  testDir: "./tests",
testMatch: ["**/*.spec.js"], // RUN ONLY THIS FILE
  timeout: 50000,
  
  expect: {
   timeout: 40000,
  },
  reporter:'html',
  use: {
    testIdAttribute: 'data-automation-id',
    headless: true,
  },
  projects: [
    {
      name: "chromium",
      use: { browserName: "chromium" ,
        screenshot:'on',
        trace:'on'
      }
    }
  ]
});
