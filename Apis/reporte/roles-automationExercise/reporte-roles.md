# Reporte de ejecución – Roles (matriz de accesos por credenciales)
Fecha de preparación: 8-dic-2026 (hora de Lima)
API: AutomationExercise · lista de APIs en https://automationexercise.com/api_list (14 APIs, base https://automationexercise.com/api)
Ejecución: Postman Collection Runner · entorno roles automationexercise · 1 iteración · **pendiente**
Credenciales de prueba: mahestrella@hotmail.com / 12345 (variables `email` y `password` del entorno)
Resultado: **pendiente de ejecución** · 15 peticiones · 30 pruebas declaradas

> **Estado: plantilla lista para completar.** Este reporte se preparó sin ejecutar las colecciones (el entorno donde se armó no tiene acceso a automationexercise.com), por eso **no hay resultados reales**. Las pruebas, los códigos esperados y el número de pruebas declaradas salen directamente de las colecciones de `api/postman`. Tras ejecutar con el Collection Runner, reemplaza cada `PENDIENTE` por `PASÓ` o `FALLÓ`, completa «Qué llegó» y pega las capturas en el .docx de evidencias.

> AutomationExercise no tiene tokens ni roles: la identidad es el par email + contraseña. Por eso la matriz cruza 4 endpoints de cuenta con 3 situaciones: sin credenciales, cuenta propietaria y credenciales incorrectas. Cada petición de la matriz tiene 2 pruebas: una línea informativa `MATRIZ` (siempre pasa, registra el código real en la variable `resumenQA`) y la prueba del código esperado. † = resultado esperado como hipótesis, no documentado en la web (solo la API 8, verifyLogin sin email, está documentada).

## Matriz de acceso

Código esperado y, tras ejecutar, el real (anotar entre paréntesis el esperado cuando no coincida).

| Petición | Sin credenciales | Cuenta propietaria | Credenciales incorrectas |
|---|---|---|---|
| POST /verifyLogin | 400 (doc.) / real — | 200 / real — | 404 (contraseña) / real — |
| GET /getUserDetailByEmail | 400 † / real — | 200 / real — | 404 (email inexistente) / real — |
| PUT /updateAccount | 400 † / real — | 200 / real — | 404 † / real — |
| DELETE /deleteAccount | 400 † / real — | 200 (limpieza) / real — | 404 † / real — |

## Detalle
```
PENDIENTE: DELETE deleteAccount – limpieza previa – sin validación | Código esperado 200 o 404 (real: ____)
PENDIENTE: POST createAccount – cuenta propietaria – 201 | Código esperado 201 (real: ____)
PENDIENTE: POST verifyLogin sin parámetros – sin credenciales – 400 | Código esperado 400 (real: ____)
PENDIENTE: GET getUserDetailByEmail sin email – sin credenciales – 400 | Código esperado 400 (real: ____)
PENDIENTE: PUT updateAccount sin parámetros – sin credenciales – 400 | Código esperado 400 (real: ____)
PENDIENTE: DELETE deleteAccount sin parámetros – sin credenciales – 400 | Código esperado 400 (real: ____)
PENDIENTE: POST verifyLogin – cuenta propietaria – 200 | Código esperado 200 (real: ____)
PENDIENTE: GET getUserDetailByEmail – cuenta propietaria – 200 | Código esperado 200 (real: ____)
PENDIENTE: PUT updateAccount – cuenta propietaria – 200 | Código esperado 200 (real: ____)
PENDIENTE: POST verifyLogin contraseña incorrecta – 404 | Código esperado 404 (real: ____)
PENDIENTE: PUT updateAccount contraseña incorrecta – 404 | Código esperado 404 (real: ____)
PENDIENTE: GET getUserDetailByEmail – city sin cambios tras el rechazo – 200 | Código esperado 200 (real: ____)
PENDIENTE: DELETE deleteAccount contraseña incorrecta – 404 | Código esperado 404 (real: ____)
PENDIENTE: GET getUserDetailByEmail email inexistente – 404 | Código esperado 404 (real: ____)
PENDIENTE: DELETE deleteAccount – cuenta propietaria – 200 | Código esperado 200 (real: ____)
```

## Resumen (IA)

| Petición | Pruebas declaradas | Resultado | Qué confirmar |
|---|---|---|---|
| POST /verifyLogin | 6 | Pendiente | Control de credenciales: distinguir faltantes de incorrectas |
| GET /getUserDetailByEmail | 9 | Pendiente | No pide contraseña: confirmar si entrega datos personales solo con el email |
| PUT /updateAccount | 6 | Pendiente | Con contraseña incorrecta no debe modificar datos (control de `city`) |
| DELETE /deleteAccount | 7 | Pendiente | Con contraseña incorrecta no debe borrar la cuenta (incluye limpieza previa y final) |
| POST /createAccount (preparación) | 2 | Pendiente | Crea la cuenta propietaria |

Completar tras ejecutar: pruebas que pasaron, pruebas que fallaron y los accesos que no coinciden con lo esperado.

## Puntos a vigilar (hipótesis a confirmar al ejecutar)

**GET /getUserDetailByEmail – sin contraseña**
- Qué pedimos: consultar los datos de la cuenta con solo el email.
- Qué esperábamos: 200 con los datos (la web documenta únicamente el parámetro `email`).
- Qué llegó: ____
- Posible causa: el endpoint no exige credenciales. Riesgo: cualquiera que conozca un email obtiene datos personales de esa cuenta.

**PUT /updateAccount y DELETE /deleteAccount – contraseña incorrecta**
- Qué pedimos: modificar y eliminar la cuenta enviando una contraseña equivocada.
- Qué esperábamos: 404 sin ningún cambio. El control posterior debe mostrar `city = Cusco`, y la cuenta debe seguir existiendo hasta la limpieza.
- Qué llegó: ____
- Posible causa si falla: el servidor no valida la contraseña antes de modificar o borrar. Riesgo: cualquiera podría alterar o eliminar cuentas ajenas.

**Peticiones sin parámetros (carpeta 01) †**
- Qué pedimos: llamar a cada endpoint sin email ni contraseña.
- Qué esperábamos: 400 por parámetro faltante.
- Qué llegó: ____ (confirmar también el texto del mensaje).

## Observaciones de la ejecución
- **Código HTTP frente a `responseCode`:** según el comportamiento conocido de esta web, las respuestas de error (400, 404, 405) se entregan dentro del cuerpo en `responseCode`, mientras que el status HTTP del Runner puede seguir en 200. Las colecciones validan `responseCode`. Al ejecutar, anota también el status HTTP real: si difiere del código del cuerpo, es un hallazgo a reportar (un cliente que mire solo el status HTTP creería que el error fue un éxito).
- **La preparación y la limpieza no forman parte de la matriz:** la carpeta 00 crea la cuenta (con limpieza previa) y la 04 la elimina. Ejecutar la colección completa y en orden.
- **Cuenta compartida:** la matriz usa mahestrella@hotmail.com / 12345 (variables `email` y `password` del entorno). No ejecutar dos corridas a la vez.
- **Variable `resumenQA`:** al terminar, copiar su valor desde el entorno; contiene las líneas `MATRIZ | endpoint | escenario | real: código` para completar la matriz.

## Evidencia
Ver `Evidencias-Roles.docx` (capturas del Runner y de la variable `resumenQA`).
