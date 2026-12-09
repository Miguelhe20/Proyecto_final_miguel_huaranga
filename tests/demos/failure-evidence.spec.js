import { test, expect } from '@playwright/test';

// DEMO: falla a propósito para generar una captura de error en el reporte.
// Está fuera de la suite real (ver testIgnore en playwright.config.js).
// Se ejecuta con: npm run demo:error
test('CP-DEMO-01: falla a propósito para generar evidencia', async ({ page }) => {
  await page.goto('/login');
  await expect(page.getByRole('heading', { name: 'Texto que no existe en la página' })).toBeVisible({
    timeout: 3000,
  });
});
