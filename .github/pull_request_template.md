## Qué cambia
Suite web completa (autenticación, carrito y checkout) con reporte de ejecución, para automationexercise.com.

## Cambios
- [ ] `pages/`: un Page Object por pantalla, sin `expect` ni datos de prueba
- [ ] `tests/auth/`, `tests/shop/`: casos con código `CP-…` en español
- [ ] `test-data/*.json`: datos fuera del código, sin secretos
- [ ] `tests/fixtures.js`: caminos repetidos y sesión guardada
- [ ] `playwright.config.js`: reporter HTML + JSON, `screenshot: only-on-failure`, `trace: on-first-retry`
- [ ] `README.md`: siete apartados y métricas iniciales con fecha
- [ ] `.env.example` con nombres y sin valores; `.env` en `.gitignore`

## Checklist antes de aprobar
- [ ] `npm run test:chromium` ejecutado y reporte abierto (`npm run report`)
- [ ] Captura de la pantalla principal del reporte en `evidencias/`
- [ ] Reintentos solo en pruebas que no crean pedidos (checkout sin reintentos)
- [ ] Sin `waitForTimeout`; demos fuera de la suite
- [ ] `git status` no muestra `.env`, `node_modules`, `playwright-report/`, `test-results/` ni `results.json`
- [ ] Sin credenciales escritas en el código (solo `process.env`)

## Evidencia
Pega aquí la salida de la ejecución o una captura del reporte.
