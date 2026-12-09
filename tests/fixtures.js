import { readFileSync } from 'node:fs';
import { test as base, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';
import { ProductPage } from '../pages/ProductPage.js';
import { CartPage } from '../pages/CartPage.js';
import { BillingPage } from '../pages/BillingPage.js';
import { PaymentPage } from '../pages/PaymentPage.js';

// Lectura de JSON con fs: funciona igual con "type": "module" y sin configuración extra.
function readJson(relativePath) {
  return JSON.parse(readFileSync(new URL(relativePath, import.meta.url), 'utf-8'));
}

export const checkoutData = readJson('../test-data/checkout-data.json');
export const cartData = readJson('../test-data/cart-data.json');
export const invalidLogins = readJson('../test-data/invalid-logins.json');

// Si falta una variable, aviso claro (se muestra el nombre, nunca el valor).
export function requireEnv(name) {
  if (!process.env[name]) {
    throw new Error(
      `Falta la variable ${name}. Copia .env.example a .env y complétala (ver docs/CREDENCIALES_PRUEBA.md).`,
    );
  }
  return process.env[name];
}

// Los anuncios del sitio tapan botones y vuelven inestable el test.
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

  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  productPage: async ({ page }, use) => {
    await use(new ProductPage(page));
  },
  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },
  billingPage: async ({ page }, use) => {
    await use(new BillingPage(page));
  },
  paymentPage: async ({ page }, use) => {
    await use(new PaymentPage(page));
  },

  // Sesión guardada: inicia sesión UNA vez por worker y comparte el estado EN MEMORIA.
  // No se escribe ningún archivo con secretos.
  shopStorageState: [
    async ({ browser }, use) => {
      const context = await browser.newContext({ baseURL: requireEnv('BASE_URL') });
      const page = await context.newPage();
      await blockAds(page);
      const loginPage = new LoginPage(page);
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
    { loginPage, productPage, cartPage, billingPage, orderData },
    use,
  ) => {
    await loginPage.goto();
    await loginPage.login(requireEnv('LOGIN_EMAIL'), requireEnv('LOGIN_PASSWORD'));
    await expect(loginPage.loggedInAs).toBeVisible();
    await productPage.addProduct(orderData.productName);
    await cartPage.goto();
    await cartPage.startCheckout();
    await billingPage.waitForSavedAddress();
    await use(billingPage);
  },
});

// Variante con sesión guardada: el contexto nace autenticado y salta el formulario.
export const testWithSession = test.extend({
  storageState: async ({ shopStorageState }, use) => {
    await use(shopStorageState);
  },
  checkoutAtBillingWithSession: async (
    { productPage, cartPage, billingPage, orderData },
    use,
  ) => {
    await productPage.addProduct(orderData.productName);
    await cartPage.goto();
    await cartPage.startCheckout();
    await billingPage.waitForSavedAddress();
    await use(billingPage);
  },
});

export { expect };
