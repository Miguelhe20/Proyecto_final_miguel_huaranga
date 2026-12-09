import { defineConfig } from '@playwright/test';
import baseConfig from './playwright.config.js';

// Config aparte para las demos: no pisa el reporte de la suite real.
export default defineConfig({
  ...baseConfig,
  testDir: './tests/demos',
  testIgnore: [],
  outputDir: 'test-results-demo',
  reporter: [
    ['list'],
    ['html', { outputFolder: 'playwright-report-demo', open: 'never' }],
    ['json', { outputFile: 'results-demo.json' }],
  ],
});
