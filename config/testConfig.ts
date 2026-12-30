import { getEnvironmentConfig } from './environments';

export const env = getEnvironmentConfig();

export const frameworkConfig = {
  appName: 'Automation Exercise',
  reportsDir: 'reports',
  screenshotsDir: 'reports/screenshots',
  tracesDir: 'reports/traces',
  videosDir: 'reports/videos',
  visualSnapshotsDir: 'tests/visual',
  defaultTimeout: 30_000,
  expectTimeout: 10_000
} as const;
