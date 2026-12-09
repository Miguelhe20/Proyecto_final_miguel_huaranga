# Credenciales de prueba para compartir

Cuenta de prueba de https://automationexercise.com para ejecutar la suite `qa-playwright`.

| Dato | Valor |
| --- | --- |
| Dirección de la tienda (`BASE_URL`) | https://automationexercise.com |
| Correo (`LOGIN_EMAIL`) | mahestrella@hotmail.com |
| Contraseña (`LOGIN_PASSWORD`) | 12345 |

## Cómo usarlas
1. En la raíz del proyecto copia `.env.example` a `.env`.
2. Pega los tres valores de la tabla en `.env`.
3. Ejecuta `npm run test:chromium`.

## Reglas
- Es una cuenta solo de prueba: no uses datos personales reales en ella.
- La prueba de checkout (`npm run test:shop`) crea pedidos reales en esta cuenta.
- Este archivo se guarda como `docs/credenciales-prueba.local.md`, que está en el `.gitignore`: se comparte por mensaje o correo, **no se sube a Git**.
