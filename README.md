# qa-playwright

Suite de automatización web (Playwright, JavaScript) sobre https://automationexercise.com con Page Object Model.

## Estructura
```
qa-playwright/
├── pages/
│   ├── LoginPage.js            ← login
│   ├── CheckoutCartPage.js     ← productos y carrito
│   ├── CheckoutLoginPage.js    ← login dentro del checkout (extiende LoginPage)
│   ├── BillingPage.js          ← dirección y revisión del pedido
│   └── PaymentPage.js          ← pago y confirmación
├── tests/
│   ├── fixtures.js             ← camino hasta la dirección y sesión guardada
│   ├── auth/login.spec.js      ← autenticación
│   └── shop/checkout.spec.js   ← flujo transaccional (CP-CHECKOUT-01 a 04)
├── test-data/checkout-data.json ← datos del flujo (sin secretos)
├── .github/pull_request_template.md
├── .env                        ← NO se sube a Git
├── .env.example                ← SÍ se sube
├── .gitignore
├── package.json
└── playwright.config.js
```

## Puesta en marcha
```bash
npm install
npx playwright install chromium
cp .env.example .env     # Windows PowerShell: Copy-Item .env.example .env
# edita .env con tus valores reales
npm test
```

## Ejecución
```bash
npm test                # todo
npm run test:auth       # autenticación
npm run test:shop       # checkout (CP-CHECKOUT-01 crea pedidos reales en la cuenta de prueba)
npm run test:stable     # --repeat-each=5 solo en CP-CHECKOUT-02, 03 y 04 (no crean pedidos)
npm run report
```

## Casos del checkout
| ID | Descripción |
| --- | --- |
| CP-CHECKOUT-01 | Completar el pedido con tarjeta, una vez por conjunto de datos del JSON |
| CP-CHECKOUT-02 | Sin sesión el checkout pide iniciar sesión |
| CP-CHECKOUT-03 | Dirección de facturación igual a la de entrega y el resumen muestra el producto |
| CP-CHECKOUT-04 | Con la sesión guardada se llega a la dirección sin pasar por el login |

## Reglas del Page Object
1. La clase hace; el test verifica (los `expect` viven en el test).
2. Una clase por página, con el mismo nombre que su archivo.
3. Sin datos de prueba dentro de la clase.
4. Locators como sustantivos, métodos como verbos.
