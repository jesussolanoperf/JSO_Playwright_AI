import { defineConfig, devices } from '@playwright/test';
import type { PlaywrightTestConfig } from '@playwright/test';
import { env, frameworkConfig } from './config/testConfig';

type CustomOptions = {
  credentials: {
    email: string;
    password: string;
  };
};

const config: PlaywrightTestConfig<CustomOptions> = defineConfig<CustomOptions>({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 3 : 1,
  workers: process.env.CI ? 2 : 1,
  timeout: frameworkConfig.defaultTimeout,
  expect: {
    timeout: frameworkConfig.expectTimeout,
    toHaveScreenshot: {
      maxDiffPixelRatio: 0.02
    }
  },
  reporter: [
    ['list'],
    ['html', { outputFolder: 'reports/html', open: 'never' }],
    ['json', { outputFile: 'reports/artifacts/results.json' }],
    ['junit', { outputFile: 'reports/junit/results.xml' }]
  ],
  outputDir: 'test-results',
  snapshotPathTemplate: '{testDir}/visual/{testFilePath}/{arg}{ext}',
  use: {
    baseURL: env.baseURL,
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'on-first-retry',
    actionTimeout: 25_000,
    navigationTimeout: 60_000,
    ignoreHTTPSErrors: true,
    viewport: { width: 1440, height: 900 }
  },
  projects: [
    {
      name: 'chromium-qa',
      use: {
        ...devices['Desktop Chrome']
      }
    },
    {
      name: 'firefox-qa',
      use: {
        ...devices['Desktop Firefox']
      }
    },
    {
      name: 'webkit-qa',
      use: {
        ...devices['Desktop Safari']
      }
    }
  ]
});

export default config;
