import { readFileSync } from 'node:fs';
import { test as base, expect } from '@playwright/test';
import { CheckoutCartPage } from '../pages/CheckoutCartPage.js';
import { CheckoutLoginPage } from '../pages/CheckoutLoginPage.js';
import { BillingPage } from '../pages/BillingPage.js';
import { PaymentPage } from '../pages/PaymentPage.js';

const checkoutData = JSON.parse(
  readFileSync(new URL('../test-data/checkout-data.json', import.meta.url), 'utf-8'),
);

// Si falta una variable, aviso claro (se muestra el nombre, nunca el valor).
function requireEnv(name) {
  if (!process.env[name]) {
    throw new Error(`Falta la variable ${name}. Copia .env.example a .env y complétala.`);
  }
  return process.env[name];
}

// Los anuncios del sitio tapan botones y vuelven inestable el test (mismo patrón que login.spec.js).
async function blockAds(page) {
  await page.route(/googlesyndication|doubleclick|googleads|adservice\.google/, (route) =>
    route.abort(),
  );
}

export const test = base.extend({
  // Conjunto de datos del pedido; cada describe lo cambia con test.use({ orderData }).
  orderData: [checkoutData.orders[0], { option: true }],

  blockAds: [
    async ({ page }, use) => {
      await blockAds(page);
      await use();
    },
    { auto: true },
  ],

  checkoutCartPage: async ({ page }, use) => {
    await use(new CheckoutCartPage(page));
  },
  checkoutLoginPage: async ({ page }, use) => {
    await use(new CheckoutLoginPage(page));
  },
  billingPage: async ({ page }, use) => {
    await use(new BillingPage(page));
  },
  paymentPage: async ({ page }, use) => {
    await use(new PaymentPage(page));
  },

  // Sesión guardada: inicia sesión UNA vez por proceso (worker) y comparte el estado EN MEMORIA.
  // No se escribe ningún archivo con secretos.
  shopStorageState: [
    async ({ browser }, use) => {
      const context = await browser.newContext({ baseURL: requireEnv('BASE_URL') });
      const page = await context.newPage();
      await blockAds(page);
      const loginPage = new CheckoutLoginPage(page);
      await loginPage.goto();
      await loginPage.login(requireEnv('LOGIN_EMAIL'), requireEnv('LOGIN_PASSWORD'));
      await expect(loginPage.loggedInAs).toBeVisible();
      const state = await context.storageState();
      await context.close();
      await use(state);
    },
    { scope: 'worker' },
  ],

  // Camino hasta la dirección (con formulario de login): login -> producto -> carrito -> /checkout.
  checkoutAtBilling: async (
    { checkoutLoginPage, checkoutCartPage, billingPage, orderData },
    use,
  ) => {
    await checkoutLoginPage.goto();
    await checkoutLoginPage.login(requireEnv('LOGIN_EMAIL'), requireEnv('LOGIN_PASSWORD'));
    await expect(checkoutLoginPage.loggedInAs).toBeVisible();
    await checkoutCartPage.addProduct(orderData.productName);
    await checkoutCartPage.startCheckout();
    await billingPage.waitForSavedAddress();
    await use(billingPage);
  },
});

// Variante con sesión guardada: el contexto nace autenticado y salta el formulario.
export const testWithSession = test.extend({
  storageState: async ({ shopStorageState }, use) => {
    await use(shopStorageState);
  },
  checkoutAtBillingWithSession: async ({ checkoutCartPage, billingPage, orderData }, use) => {
    await checkoutCartPage.addProduct(orderData.productName);
    await checkoutCartPage.startCheckout();
    await billingPage.waitForSavedAddress();
    await use(billingPage);
  },
});

export { expect, checkoutData };
