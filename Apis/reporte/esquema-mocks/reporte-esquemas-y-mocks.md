# Reporte de ejecución – Esquemas y mocks AutomationExercise
Fecha de preparación: 8-dic-2026 (hora de Lima)
API: AutomationExercise · lista de APIs en https://automationexercise.com/api_list (14 APIs, base https://automationexercise.com/api)
Credenciales de prueba: mahestrella@hotmail.com / 12345 (variables `email` y `password` del entorno)
Resultado: **pendiente de ejecución** · 39 pruebas declaradas (29 contra la API real y 10 contra el mock)

> **Estado: plantilla lista para completar.** Este reporte se preparó sin ejecutar las colecciones (el entorno donde se armó no tiene acceso a automationexercise.com), por eso **no hay resultados reales**. Las pruebas, los códigos esperados y el número de pruebas declaradas salen directamente de las colecciones de `api/postman`. Tras ejecutar con el Collection Runner, reemplaza cada `PENDIENTE` por `PASÓ` o `FALLÓ`, completa «Qué llegó» y pega las capturas en el .docx de evidencias.

| Ejecución | Hora | Entorno | Peticiones | Pruebas | Pasaron | Fallaron | Duración | Resp. promedio |
|---|---|---|---|---|---|---|---|---|
| Validación de esquemas (API real) | — | AutomationExercise – automatización | 15 | 29 | — | — | — | — |
| Mocks de defectos (mock local, puerto 4500) | — | AutomationExercise – automatización | 10 | 10 | — | — | — | — |

> **Esquemas:** cada respuesta de la API real se valida contra un esquema JSON armado a partir de las respuestas descritas en la lista de APIs de la web (tipos y campos obligatorios con `required`). Como la web no publica un contrato formal, el esquema describe lo observado; un fallo indica que la respuesta cambió o que el esquema debe ajustarse.
> **Mocks:** un mock local devuelve, para los mismos tipos de endpoint, respuestas con un defecto fabricado (tipo incorrecto, campo faltante, nulo). Cada prueba confirma que el esquema **detecta** el defecto (`to.throw()`): verde significa que el esquema falló, como se esperaba.

## Detalle

### Validación de esquemas (API real)
```
PENDIENTE: 01 GET productsList – esquema ProductsResponse – 200 | 2 pruebas (código y cumple el esquema)
PENDIENTE: 02 POST productsList – esquema MessageResponse – 405 | 2 pruebas (código y cumple el esquema)
PENDIENTE: 03 GET brandsList – esquema BrandsResponse – 200 | 2 pruebas (código y cumple el esquema)
PENDIENTE: 04 PUT brandsList – esquema MessageResponse – 405 | 2 pruebas (código y cumple el esquema)
PENDIENTE: 05 POST searchProduct – esquema ProductsResponse – 200 | 2 pruebas (código y cumple el esquema)
PENDIENTE: 06 POST searchProduct sin parámetro – esquema MessageResponse – 400 | 2 pruebas (código y cumple el esquema)
PENDIENTE: 00 DELETE deleteAccount – limpieza previa – sin validación | 1 pruebas (código y cumple el esquema)
PENDIENTE: 11 POST createAccount – esquema MessageResponse – 201 | 2 pruebas (código y cumple el esquema)
PENDIENTE: 14 GET getUserDetailByEmail – esquema UserDetailResponse – 200 | 2 pruebas (código y cumple el esquema)
PENDIENTE: 13 PUT updateAccount – esquema MessageResponse – 200 | 2 pruebas (código y cumple el esquema)
PENDIENTE: 07 POST verifyLogin – esquema MessageResponse – 200 | 2 pruebas (código y cumple el esquema)
PENDIENTE: 08 POST verifyLogin sin email – esquema MessageResponse – 400 | 2 pruebas (código y cumple el esquema)
PENDIENTE: 09 DELETE verifyLogin – esquema MessageResponse – 405 | 2 pruebas (código y cumple el esquema)
PENDIENTE: 10 POST verifyLogin inválido – esquema MessageResponse – 404 | 2 pruebas (código y cumple el esquema)
PENDIENTE: 12 DELETE deleteAccount – esquema MessageResponse – 200 | 2 pruebas (código y cumple el esquema)
```

### Mocks de defectos (mock local)
```
PENDIENTE: 01 GET /productsList – falta un campo – esquema falla | 1 prueba (el esquema detecta el defecto)
PENDIENTE: 02 GET /productsList – tipo incorrecto – esquema falla | 1 prueba (el esquema detecta el defecto)
PENDIENTE: 03 GET /brandsList – nulo inesperado – esquema falla | 1 prueba (el esquema detecta el defecto)
PENDIENTE: 04 POST /searchProduct – falta un campo – esquema falla | 1 prueba (el esquema detecta el defecto)
PENDIENTE: 05 POST /verifyLogin – tipo incorrecto – esquema falla | 1 prueba (el esquema detecta el defecto)
PENDIENTE: 06 POST /createAccount – falta un campo – esquema falla | 1 prueba (el esquema detecta el defecto)
PENDIENTE: 07 DELETE /deleteAccount – tipo incorrecto – esquema falla | 1 prueba (el esquema detecta el defecto)
PENDIENTE: 08 PUT /updateAccount – falta un campo – esquema falla | 1 prueba (el esquema detecta el defecto)
PENDIENTE: 09 GET /getUserDetailByEmail – falta un campo (anidado) – esquema falla | 1 prueba (el esquema detecta el defecto)
PENDIENTE: 10 GET /getUserDetailByEmail – tipo incorrecto (anidado) – esquema falla | 1 prueba (el esquema detecta el defecto)
```

## Resumen (IA)

| Petición | Pruebas declaradas | Resultado | Observación |
|---|---|---|---|
| 01 GET productsList – esquema ProductsResponse | 2 | Pendiente |  |
| 02 POST productsList – esquema MessageResponse | 2 | Pendiente |  |
| 03 GET brandsList – esquema BrandsResponse | 2 | Pendiente |  |
| 04 PUT brandsList – esquema MessageResponse | 2 | Pendiente |  |
| 05 POST searchProduct – esquema ProductsResponse | 2 | Pendiente |  |
| 06 POST searchProduct sin parámetro – esquema MessageResponse | 2 | Pendiente |  |
| 00 DELETE deleteAccount – limpieza previa | 1 | Pendiente |  |
| 11 POST createAccount – esquema MessageResponse | 2 | Pendiente |  |
| 14 GET getUserDetailByEmail – esquema UserDetailResponse | 2 | Pendiente |  |
| 13 PUT updateAccount – esquema MessageResponse | 2 | Pendiente |  |
| 07 POST verifyLogin – esquema MessageResponse | 2 | Pendiente |  |
| 08 POST verifyLogin sin email – esquema MessageResponse | 2 | Pendiente |  |
| 09 DELETE verifyLogin – esquema MessageResponse | 2 | Pendiente |  |
| 10 POST verifyLogin inválido – esquema MessageResponse | 2 | Pendiente |  |
| 12 DELETE deleteAccount – esquema MessageResponse | 2 | Pendiente |  |
| Mocks (10 endpoints) | 10 | Pendiente | El esquema debe detectar los 10 defectos fabricados |

Completar tras ejecutar: pruebas que pasaron, pruebas que fallaron y la causa de cada fallo de esquema.

## Puntos a vigilar (hipótesis a confirmar al ejecutar)

**Precio como texto (01 y 05 – productsList y searchProduct)**
- Qué pedimos: validar con esquema las respuestas de GET productsList y POST searchProduct.
- Qué esperábamos: `price` de tipo texto (el esquema lo define como `string`, porque así se observó: `"Rs. 500"`).
- Qué llegó: ____
- Posible causa: el precio incluye el prefijo de moneda dentro del texto. Riesgo: un cliente no puede sumar ni ordenar por precio sin procesar el texto. Si el equipo espera un número, el esquema debe cambiarse a `number` y el fallo sería un defecto.

**Campos del usuario (14 – getUserDetailByEmail)**
- Qué pedimos: validar el objeto `user`.
- Qué esperábamos: `id` entero y el resto de campos como texto; `birth_*` puede venir como texto o número.
- Qué llegó: ____
- Posible causa si falla: nombres de campo distintos a los del esquema; ajustar `required` según la respuesta real.

## Observaciones de la ejecución
- **Código HTTP frente a `responseCode`:** según el comportamiento conocido de esta web, las respuestas de error (400, 404, 405) se entregan dentro del cuerpo en `responseCode`, mientras que el status HTTP del Runner puede seguir en 200. Las colecciones validan `responseCode`. Al ejecutar, anota también el status HTTP real: si difiere del código del cuerpo, es un hallazgo a reportar (un cliente que mire solo el status HTTP creería que el error fue un éxito).
- **Datos observados al preparar el reporte (GET productsList y GET brandsList):** el precio llega como texto con prefijo de moneda (por ejemplo `"Rs. 500"`), no como número; las marcas se repiten con distinto `id` (Polo aparece con 6 ids distintos y Madame con 5); y los ids de producto no son consecutivos (faltan, por ejemplo, el 9, 10 y 17). Ninguno rompe un contrato escrito (la web no publica uno), pero conviene registrarlos como observaciones de calidad de datos.
- **Orden de ejecución:** el 00 limpia y el 11 crea la cuenta antes del 14, 13, 07, 08, 09 y 10; el 12 elimina la cuenta al final.
- **Mock:** requiere un servidor en `localhost:4500` que sirva las rutas sin el prefijo `/api`, con los cuerpos defectuosos descritos en cada petición de la colección Mocks.
- **El mock sirve para descartar falsos positivos:** si las 10 pruebas del mock pasan, los fallos contra la API real son confiables.

## Evidencia
Ver `Evidencias esquemas y mocks.docx` (capturas de las dos ejecuciones del Runner).
