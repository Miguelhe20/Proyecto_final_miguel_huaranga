## Qué cambia
Refactor de la suite de login (automationexercise.com) a Page Object Model.

## Cambios
- [ ] `pages/LoginPage.js`: locators y acciones (`goto`, `login`), sin `expect` ni datos de prueba
- [ ] `tests/auth/login.spec.js`: `test.describe` + `beforeEach` + `loginPage.login(...)`
- [ ] `baseURL` en `playwright.config.js`, leída desde `.env`
- [ ] `.env.example` agregado; `.env` en `.gitignore`

## Checklist antes de aprobar
- [ ] `npx playwright test --project=chromium` → 3 passed bajo «Autenticación»
- [ ] `git status` no muestra `.env` ni `node_modules`
- [ ] Sin credenciales escritas en el código (solo `process.env`)
- [ ] Sin `waitForTimeout`

## Evidencia
Pega aquí la salida de la ejecución o una captura del reporte.

## Entregable Semana 6: flujo transaccional (checkout)
- [ ] `pages/`: `CheckoutCartPage`, `CheckoutLoginPage`, `BillingPage`, `PaymentPage`
- [ ] `test-data/checkout-data.json` sin secretos; el flujo corre con más de un conjunto
- [ ] `tests/fixtures.js` y `tests/shop/checkout.spec.js` (CP-CHECKOUT-01 a 04, `expect` en el test)
- [ ] Esperas por estado, nunca por tiempo
- [ ] `.env.example` con nombres y valores vacíos; el `.env` no se entrega
