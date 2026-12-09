import { test, expect, invalidLogins, requireEnv } from '../fixtures.js';

// Datos EMBEBIDOS: pocos, propios de esta prueba y sin credenciales reales.
const incompleteForms = [
  { id: 'CP-AUTH-04', name: 'formulario vacío no inicia sesión', email: '', password: '' },
  { id: 'CP-AUTH-05', name: 'correo sin arroba no inicia sesión', email: 'correo-sin-arroba', password: 'cualquiera' },
];

test.describe('Autenticación', () => {
  // Estas pruebas no crean datos: un reintento clasifica una prueba inestable.
  test.describe.configure({ retries: 1 });

  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  test('CP-AUTH-01: login exitoso muestra la sesión iniciada', async ({ page, loginPage }) => {
    await loginPage.login(requireEnv('LOGIN_EMAIL'), requireEnv('LOGIN_PASSWORD'));

    await expect(page).toHaveURL(/^https:\/\/automationexercise\.com\/?$/, { timeout: 10000 });
    await expect(loginPage.loggedInAs).toBeVisible();
    await expect(loginPage.logoutLink).toBeVisible();
  });

  // Data-driven con JSON: el mismo flujo, un caso por registro.
  for (const { id, name, email, password } of invalidLogins) {
    test(`${id}: ${name}`, async ({ page, loginPage }) => {
      await loginPage.login(
        email ?? requireEnv('LOGIN_EMAIL'),
        password ?? requireEnv('LOGIN_PASSWORD'),
      );

      await expect(loginPage.errorMessage).toBeVisible();
      await expect(page).toHaveURL(/\/login/);
    });
  }

  // Data-driven con datos embebidos: el navegador bloquea el envío del formulario.
  for (const { id, name, email, password } of incompleteForms) {
    test(`${id}: ${name}`, async ({ page, loginPage }) => {
      await loginPage.login(email, password);

      await expect(page).toHaveURL(/\/login/);
      await expect(loginPage.loggedInAs).toBeHidden();
    });
  }

  test('CP-AUTH-06: cerrar sesión devuelve al formulario de login', async ({ page, loginPage }) => {
    await loginPage.login(requireEnv('LOGIN_EMAIL'), requireEnv('LOGIN_PASSWORD'));
    await expect(loginPage.loggedInAs).toBeVisible();

    await loginPage.logout();

    await expect(page).toHaveURL(/\/login/);
    await expect(loginPage.loginButton).toBeVisible();
  });
});
