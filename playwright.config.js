import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';

// Lee el archivo .env y lo deja en process.env
dotenv.config();

export default defineConfig({
  testDir: './tests',
  testIgnore: '**/demos/**', // las demos son material aparte: no forman parte de la suite
  fullyParallel: true,
  retries: 0, // los reintentos se activan solo donde no se crean datos (auth y carrito)
  reporter: [
    ['list'],
    ['html', { outputFolder: 'playwright-report', open: 'never' }],
    ['json', { outputFile: 'results.json' }],
  ],
  use: {
    baseURL: process.env.BASE_URL, // dominio SIN ruta; cada goto lleva solo la ruta
    screenshot: 'only-on-failure', // captura de la pantalla cuando una prueba falla
    trace: 'on-first-retry', // grabación navegable al primer reintento
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
});
