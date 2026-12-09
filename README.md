# qa-playwright · Suite de automatización web

Suite de pruebas end-to-end con **Playwright (JavaScript)** sobre la tienda de práctica
https://automationexercise.com. Cubre **autenticación**, **carrito** y **checkout**, usa el patrón
**Page Object**, **datos en JSON** (data-driven) y deja un **reporte HTML** en cada ejecución.

---

## 1. Qué es

| Característica | Dónde se ve |
| --- | --- |
| Pruebas organizadas por funcionalidad (feature) | `tests/auth/`, `tests/shop/` |
| Una clase por pantalla (Page Object) | `pages/` |
| Mismo flujo con varios datos (data-driven) | `test-data/*.json` y datos embebidos en `login.spec.js` |
| Caminos repetidos resueltos una vez (fixtures) | `tests/fixtures.js` |
| Sesión guardada: login una vez por worker | `shopStorageState` en `tests/fixtures.js` |
| Reporte HTML + JSON integrado | `playwright.config.js` |
| Evidencia de errores en Word | `npm run evidence:word` |

### Funcionalidades y casos de prueba

| Feature | Archivo | Casos |
| --- | --- | --- |
| Autenticación | `tests/auth/login.spec.js` | CP-AUTH-01 login exitoso · CP-AUTH-02 y 03 credenciales incorrectas (JSON) · CP-AUTH-04 y 05 formulario incompleto (datos embebidos) · CP-AUTH-06 cerrar sesión |
| Carrito | `tests/shop/cart.spec.js` | CP-CARRITO-01 cantidad y total (una vez por producto del JSON) · 02 varios productos · 03 eliminar producto |
| Checkout | `tests/shop/checkout.spec.js` | CP-CHECKOUT-01 pedido completo con tarjeta (una vez por conjunto del JSON) · 02 sin sesión pide login · 03 dirección y resumen coherentes · 04 sesión guardada |

---

## 2. Requisitos

- **Node.js** 20 o superior (`node -v`)
- **Git**
- Conexión a internet (la suite prueba una web pública)
- Una **cuenta de prueba** en automationexercise.com (ver `docs/CREDENCIALES_PRUEBA.md`)

---

## 3. Instalación

```bash
git clone <url-del-repositorio>
cd qa-playwright
npm install
npx playwright install chromium
```

---

## 4. Configuración (`.env` y credenciales)

El archivo `.env` guarda los datos de la cuenta de prueba. **No se sube a Git.**

```bash
# macOS / Linux
cp .env.example .env
# Windows PowerShell
Copy-Item .env.example .env
```

Abre `.env` y completa:

```
BASE_URL=https://automationexercise.com
LOGIN_EMAIL=<correo de la cuenta de prueba>
LOGIN_PASSWORD=<contraseña de la cuenta de prueba>
```

Cómo conseguir esos datos (cuenta compartida o creada por ti): **`docs/CREDENCIALES_PRUEBA.md`**.

Si falta una variable, la prueba falla con un mensaje claro que dice cuál es.

---

## 5. Ejecución

| Quiero… | Comando |
| --- | --- |
| Ver cuántas pruebas hay, sin ejecutarlas | `npm run test:list` |
| Ejecutar toda la suite | `npm run test:chromium` |
| Solo autenticación | `npm run test:auth` |
| Solo carrito | `npm run test:cart` |
| Solo checkout (**crea 2 pedidos reales** en la cuenta de prueba) | `npm run test:shop` |
| Repetir 5 veces auth y carrito para detectar pruebas inestables | `npm run test:stable` |
| Abrir el reporte HTML | `npm run report` (Ctrl+C para cerrarlo) |
| Modo visual de Playwright | `npm run test:ui` |

Para pasar argumentos a Playwright usa `--`: `npm test -- --list`.

### Reporte y evidencia

Cada corrida genera, sin versionarse (están en `.gitignore`):

- `playwright-report/`: reporte HTML (se abre con `npm run report`).
- `results.json`: resultado en formato JSON.
- `test-results/`: captura de pantalla de cada prueba **que falla** y *trace* al primer reintento.

**Captura del reporte como evidencia:** después de una corrida completa abre el reporte, toma una
captura de la pantalla principal y guárdala en `evidencias/`.

### Evidencia de errores en Word

```bash
npm run test:chromium        # genera results.json y las capturas de los fallos
npm run evidence:word        # crea evidencias/reporte-fallos.docx
```

El Word incluye el resumen de la corrida, el mensaje de error y la **captura de pantalla** de cada
prueba fallida o inestable. Si no hubo errores, el documento lo indica.
`evidencias/PLANTILLA_reporte-fallos.docx` es una plantilla para completarlo a mano.

Para ver el flujo sin esperar a que algo falle, ejecuta la demo que falla a propósito:

```bash
npm run demo:error           # tests/demos/: fuera de la suite real
npm run evidence:word:demo   # crea evidencias/reporte-fallos-demo.docx
```

### Reintentos

Solo donde **no se crean datos**: autenticación y carrito usan 1 reintento
(`test.describe.configure({ retries: 1 })`). El **checkout no tiene reintentos**: cada intento crearía
un pedido real. Una prueba marcada *Flaky* en el reporte es una tarea pendiente: se anota su nombre y
su causa, y se corrige con una espera por condición.

### Allure (opcional)

El reporte de Playwright ya cumple el entregable. Si quieres tendencias e historial:

```bash
npm install -D allure-playwright allure
npx playwright test --project=chromium --reporter=allure-playwright
npx allure generate allure-results --clean
npx allure open
```

---

## 6. Estructura

```
qa-playwright/
├── pages/                          ← una clase por pantalla
│   ├── LoginPage.js
│   ├── ProductPage.js              ← listado, detalle y aviso «Added!»
│   ├── CartPage.js                 ← carrito y arranque del checkout
│   ├── BillingPage.js              ← dirección y revisión del pedido
│   ├── PaymentPage.js              ← pago, confirmación y factura
│   └── utils.js
├── tests/
│   ├── fixtures.js                 ← caminos repetidos y sesión guardada
│   ├── auth/login.spec.js          ← feature: autenticación
│   ├── shop/cart.spec.js           ← feature: carrito
│   ├── shop/checkout.spec.js       ← feature: checkout
│   └── demos/                      ← material aparte, fuera de la suite
├── test-data/                      ← datos en JSON (sin secretos)
│   ├── invalid-logins.json
│   ├── cart-data.json
│   └── checkout-data.json
├── scripts/generate-word-evidence.js  ← Word con capturas de errores
├── evidencias/                     ← capturas del reporte y Word de fallos
├── docs/CREDENCIALES_PRUEBA.md     ← qué datos necesita la suite y cómo obtenerlos
├── .github/pull_request_template.md
├── .env                            ← NO se sube a Git
├── .env.example                    ← SÍ se sube (nombres, sin valores)
├── .gitignore
├── package.json
├── playwright.config.js            ← reporter, evidencia y reintentos
└── playwright.demo.config.js       ← config de las demos
```

### Reglas del proyecto
1. La clase hace; el test verifica (los `expect` viven en el test).
2. Una clase por pantalla, con el mismo nombre que su archivo.
3. Sin datos de prueba dentro de las clases: van en `test-data/*.json`.
4. Locators como sustantivos, métodos como verbos.
5. Esperas por condición; nunca `waitForTimeout`.
6. Pruebas con código (`CP-…`) en español; código en inglés.

---

## 7. Métricas iniciales (línea base)

Se registran siempre con fecha y condiciones, para comparar «igual contra igual».

| Métrica | Valor |
| --- | --- |
| Fecha de la corrida | *(completar tras la primera corrida)* |
| Navegador / Playwright | Chromium · versión de `npx playwright --version` |
| Pruebas (`npm run test:list`) | **15** en 3 archivos |
| Pasaron | *(completar)* |
| Fallaron / flaky | *(completar)* |
| Tiempo total | *(completar, en segundos)* |

Cómo obtenerlos: `npm run test:chromium` muestra al final el resumen (pasaron, fallaron, flaky y
tiempo). Una corrida no es estadística: el tiempo cambia con la red, la máquina y los *workers*.

### Pruebas flaky detectadas
*(Anota aquí el nombre y la causa probable si alguna sale como Flaky en el reporte.)*

---

## Subir cambios a Git

```bash
git switch -c nombre-de-la-rama
git status                  # no deben aparecer .env, node_modules ni reportes
git add .
git commit -m "feat: suite completa con reporte"
git push -u origin nombre-de-la-rama
```

Nunca se sube el `.env`, `node_modules/`, `playwright-report/`, `test-results/` ni `results.json`.

## Solución de problemas

| Síntoma | Causa probable y solución |
| --- | --- |
| `Falta la variable LOGIN_EMAIL` | No existe `.env` o está incompleto: ver sección 4. |
| `Executable doesn't exist` | Falta `npx playwright install chromium`. |
| Un clic no responde o falla por tiempo | Anuncios de la tienda tapando el botón; la suite ya los bloquea, repite la prueba. |
| CP-CHECKOUT-03 o 04 fallan en la dirección | La cuenta de prueba debe tener la dirección completa (ver `docs/CREDENCIALES_PRUEBA.md`). |
