# Reporte de ejecución – Flujo encadenado AutomationExercise
Fecha de preparación: 8-dic-2026 (hora de Lima)
API: AutomationExercise · lista de APIs en https://automationexercise.com/api_list (14 APIs, base https://automationexercise.com/api)
Ejecución: Postman Collection Runner · entorno AutomationExercise – automatización · 1 iteración · **pendiente**
Credenciales de prueba: mahestrella@hotmail.com / 12345 (variables `email` y `password` del entorno)
Resultado: **pendiente de ejecución** · 16 peticiones · 47 pruebas declaradas

> **Estado: plantilla lista para completar.** Este reporte se preparó sin ejecutar las colecciones (el entorno donde se armó no tiene acceso a automationexercise.com), por eso **no hay resultados reales**. Las pruebas, los códigos esperados y el número de pruebas declaradas salen directamente de las colecciones de `api/postman`. Tras ejecutar con el Collection Runner, reemplaza cada `PENDIENTE` por `PASÓ` o `FALLÓ`, completa «Qué llegó» y pega las capturas en el .docx de evidencias.

> 16 peticiones encadenadas con variables: limpieza previa → catálogo (productName, productBrand) → crear cuenta → verificar (login y detalle, userId) → buscar producto y cruzar marca → actualizar → negativos → limpieza. Todas las peticiones incluyen la prueba «Tiempo de respuesta menor a 3000 ms».

## Detalle
```
PENDIENTE: DELETE deleteAccount – limpieza previa – sin validación | 2 pruebas declaradas (incluye tiempo de respuesta < 3000 ms)
PENDIENTE: GET productsList – catálogo disponible – 200 | 4 pruebas declaradas (incluye tiempo de respuesta < 3000 ms)
PENDIENTE: POST createAccount – cuenta válida – 201 | 3 pruebas declaradas (incluye tiempo de respuesta < 3000 ms)
PENDIENTE: POST verifyLogin – login con la cuenta creada – 200 | 3 pruebas declaradas (incluye tiempo de respuesta < 3000 ms)
PENDIENTE: GET getUserDetailByEmail – datos de la cuenta – 200 | 3 pruebas declaradas (incluye tiempo de respuesta < 3000 ms)
PENDIENTE: POST searchProduct – nombre del primer producto – 200 | 3 pruebas declaradas (incluye tiempo de respuesta < 3000 ms)
PENDIENTE: GET brandsList – la marca del producto existe – 200 | 4 pruebas declaradas (incluye tiempo de respuesta < 3000 ms)
PENDIENTE: PUT updateAccount – cambiar ciudad y empresa – 200 | 3 pruebas declaradas (incluye tiempo de respuesta < 3000 ms)
PENDIENTE: GET getUserDetailByEmail – cambios reflejados – 200 | 3 pruebas declaradas (incluye tiempo de respuesta < 3000 ms)
PENDIENTE: POST createAccount – email ya registrado – 400 | 2 pruebas declaradas (incluye tiempo de respuesta < 3000 ms)
PENDIENTE: POST verifyLogin – contraseña incorrecta – 404 | 3 pruebas declaradas (incluye tiempo de respuesta < 3000 ms)
PENDIENTE: POST verifyLogin – sin email – 400 | 3 pruebas declaradas (incluye tiempo de respuesta < 3000 ms)
PENDIENTE: POST productsList – método no permitido – 405 | 3 pruebas declaradas (incluye tiempo de respuesta < 3000 ms)
PENDIENTE: DELETE deleteAccount – eliminar la cuenta creada – 200 | 3 pruebas declaradas (incluye tiempo de respuesta < 3000 ms)
PENDIENTE: POST verifyLogin – login tras eliminar – 404 | 3 pruebas declaradas (incluye tiempo de respuesta < 3000 ms)
PENDIENTE: GET getUserDetailByEmail – cuenta eliminada – 404 | 2 pruebas declaradas (incluye tiempo de respuesta < 3000 ms)
```

## Resumen (IA)

| Petición | Pruebas declaradas | Resultado | Observación |
|---|---|---|---|
| DELETE deleteAccount – limpieza previa | 2 | Pendiente |  |
| GET productsList – catálogo disponible | 4 | Pendiente |  |
| POST createAccount – cuenta válida | 3 | Pendiente |  |
| POST verifyLogin – login con la cuenta creada | 3 | Pendiente |  |
| GET getUserDetailByEmail – datos de la cuenta | 3 | Pendiente |  |
| POST searchProduct – nombre del primer producto | 3 | Pendiente |  |
| GET brandsList – la marca del producto existe | 4 | Pendiente |  |
| PUT updateAccount – cambiar ciudad y empresa | 3 | Pendiente |  |
| GET getUserDetailByEmail – cambios reflejados | 3 | Pendiente |  |
| POST createAccount – email ya registrado | 2 | Pendiente |  |
| POST verifyLogin – contraseña incorrecta | 3 | Pendiente |  |
| POST verifyLogin – sin email | 3 | Pendiente |  |
| POST productsList – método no permitido | 3 | Pendiente |  |
| DELETE deleteAccount – eliminar la cuenta creada | 3 | Pendiente |  |
| POST verifyLogin – login tras eliminar | 3 | Pendiente |  |
| GET getUserDetailByEmail – cuenta eliminada | 2 | Pendiente |  |

Completar tras ejecutar: pruebas que pasaron, pruebas que fallaron y el defecto de cada fallo.

## Puntos a vigilar (hipótesis a confirmar al ejecutar)

**POST createAccount – cuenta válida – 201**
- Qué pedimos: crear la cuenta de pruebas con los 17 parámetros.
- Qué esperábamos: `responseCode` 201 y «User created!». Si falla, el Runner se detiene.
- Qué llegó: ____
- Posible causa si falla: la cuenta ya existía y la limpieza previa no pudo borrarla (otra contraseña) o hubo una corrida simultánea.

**PUT updateAccount – cambiar ciudad y empresa – 200 y GET posterior**
- Qué pedimos: cambiar `city` a Lima y `company`, y consultar de nuevo.
- Qué esperábamos: 200 y los datos nuevos en `getUserDetailByEmail`.
- Qué llegó: ____
- Posible causa si falla: la API responde «User updated!» sin persistir todos los campos; revisar qué campos cambiaron.

**POST createAccount – email ya registrado – 400**
- Qué pedimos: repetir el email de la cuenta creada.
- Qué esperábamos: rechazo 400.
- Qué llegó: ____

**GET getUserDetailByEmail – cuenta eliminada – 404**
- Qué pedimos: consultar la cuenta después de eliminarla.
- Qué esperábamos: 404.
- Qué llegó: ____

## Observaciones de la ejecución
- **Código HTTP frente a `responseCode`:** según el comportamiento conocido de esta web, las respuestas de error (400, 404, 405) se entregan dentro del cuerpo en `responseCode`, mientras que el status HTTP del Runner puede seguir en 200. Las colecciones validan `responseCode`. Al ejecutar, anota también el status HTTP real: si difiere del código del cuerpo, es un hallazgo a reportar (un cliente que mire solo el status HTTP creería que el error fue un éxito).
- **Cruce productsList–brandsList:** la prueba «La marca del producto está en la lista de marcas» usa el primer producto del catálogo; con los datos observados al preparar el reporte (Blue Top, marca Polo) debería pasar.
- **Cuenta compartida:** el flujo crea y elimina mahestrella@hotmail.com / 12345 (variables `email` y `password` del entorno). No ejecutar dos corridas a la vez.
- **Datos de prueba eliminados:** la limpieza borra la cuenta; el último GET debe responder 404.

## Evidencia
Ver `Evidencias flujo-encadenado.docx` (capturas del Runner y de las variables de colección).
