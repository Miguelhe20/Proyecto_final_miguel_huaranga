# Reporte de ejecución – Flujos API AutomationExercise
Fecha de preparación: 8-dic-2026 (hora de Lima)
API: AutomationExercise · lista de APIs en https://automationexercise.com/api_list (14 APIs, base https://automationexercise.com/api)
Ejecución: Postman Collection Runner · entorno AutomationExercise · 1 iteración · **pendiente**
Credenciales de prueba: mahestrella@hotmail.com / 12345 (variables `email` y `password` del entorno)
Resultado: **pendiente de ejecución** · 23 peticiones · 50 pruebas declaradas

> **Estado: plantilla lista para completar.** Este reporte se preparó sin ejecutar las colecciones (el entorno donde se armó no tiene acceso a automationexercise.com), por eso **no hay resultados reales**. Las pruebas, los códigos esperados y el número de pruebas declaradas salen directamente de las colecciones de `api/postman`. Tras ejecutar con el Collection Runner, reemplaza cada `PENDIENTE` por `PASÓ` o `FALLÓ`, completa «Qué llegó» y pega las capturas en el .docx de evidencias.

> Cada petición tiene pruebas sobre el cuerpo de la respuesta (`responseCode`, `message` y estructura). A diferencia del reporte de referencia, esta colección **sí** tiene scripts de prueba.

## Detalle
```
PENDIENTE: PRL-P01 | GET productsList – lista completa – 200 | esperado 200 en responseCode, real: ____
PENDIENTE: PRL-N01 | POST productsList – método no permitido – 405 | esperado 405 en responseCode, real: ____
PENDIENTE: BRL-P01 | GET brandsList – lista completa – 200 | esperado 200 en responseCode, real: ____
PENDIENTE: BRL-N01 | PUT brandsList – método no permitido – 405 | esperado 405 en responseCode, real: ____
PENDIENTE: SRC-P01 | POST searchProduct – término top – 200 | esperado 200 en responseCode, real: ____
PENDIENTE: SRC-P02 | POST searchProduct – término tshirt – 200 | esperado 200 en responseCode, real: ____
PENDIENTE: SRC-P03 | POST searchProduct – término jean – 200 | esperado 200 en responseCode, real: ____
PENDIENTE: SRC-N01 | POST searchProduct – sin search_product – 400 | esperado 400 en responseCode, real: ____
PENDIENTE: REG-P00 | DELETE deleteAccount – limpieza previa – sin validación | esperado 200 o 404 en responseCode, real: ____
PENDIENTE: REG-P01 | POST createAccount – cuenta nueva – 201 | esperado 201 en responseCode, real: ____
PENDIENTE: REG-N01 | POST createAccount – email ya registrado – 400 | esperado 400 en responseCode, real: ____
PENDIENTE: VLG-P01 | POST verifyLogin – credenciales válidas – 200 | esperado 200 en responseCode, real: ____
PENDIENTE: VLG-N01 | POST verifyLogin – sin email – 400 | esperado 400 en responseCode, real: ____
PENDIENTE: VLG-N02 | DELETE verifyLogin – método no permitido – 405 | esperado 405 en responseCode, real: ____
PENDIENTE: VLG-N03 | POST verifyLogin – credenciales inválidas – 404 | esperado 404 en responseCode, real: ____
PENDIENTE: VLG-N04 | POST verifyLogin – contraseña incorrecta – 404 | esperado 404 en responseCode, real: ____
PENDIENTE: ACC-P01 | GET getUserDetailByEmail – cuenta existente – 200 | esperado 200 en responseCode, real: ____
PENDIENTE: ACC-P02 | PUT updateAccount – cambio de ciudad y empresa – 200 | esperado 200 en responseCode, real: ____
PENDIENTE: ACC-P03 | GET getUserDetailByEmail – refleja la actualización – 200 | esperado 200 en responseCode, real: ____
PENDIENTE: ACC-N01 | GET getUserDetailByEmail – email inexistente – 404 | esperado 404 en responseCode, real: ____
PENDIENTE: ACC-P04 | DELETE deleteAccount – credenciales válidas – 200 | esperado 200 en responseCode, real: ____
PENDIENTE: ACC-N02 | DELETE deleteAccount – cuenta ya eliminada – 404 | esperado 404 en responseCode, real: ____
PENDIENTE: ACC-N03 | POST verifyLogin – login tras eliminar – 404 | esperado 404 en responseCode, real: ____
```

## Resumen (IA)

| Carpeta | Peticiones | Pruebas declaradas | Resultado | Qué confirmar |
|---|---|---|---|---|
| Products | 2 | 5 | Pendiente | 200 con la lista de productos; el POST devuelve 405 con el mensaje de método no permitido |
| Brands | 2 | 4 | Pendiente | 200 con la lista de marcas; el PUT devuelve 405 |
| Search | 4 | 14 | Pendiente | top, tshirt y jean devuelven productos; sin `search_product` responde 400 |
| Register | 3 | 4 | Pendiente | REG-P00 limpia la cuenta; REG-P01 crea (201); REG-N01 rechaza el email repetido (confirmar el texto real) |
| Login | 5 | 10 | Pendiente | válido 200, sin email 400, DELETE 405, inválidos 404 |
| Account | 7 | 13 | Pendiente | consulta, actualización y eliminación; los negativos tras eliminar deben dar 404 |

Completar tras ejecutar: pruebas que pasaron, pruebas que fallaron y los casos fallidos con su causa.

## Puntos a vigilar (hipótesis a confirmar al ejecutar)

**PRL-N01, BRL-N01, VLG-N02 | métodos no permitidos (405)**
- Qué pedimos: POST a productsList, PUT a brandsList y DELETE a verifyLogin.
- Qué esperábamos: `responseCode` 405 y el mensaje «This request method is not supported.» (documentado en la web).
- Qué llegó: ____ (anotar también el status HTTP del Runner).
- Posible causa: si el status HTTP es 200 con 405 en el cuerpo, la API no usa el código HTTP para señalar el error.

**REG-N01 | POST createAccount – email ya registrado**
- Qué pedimos: crear otra vez la cuenta de REG-P01 con el mismo email.
- Qué esperábamos: rechazo 400 (caso no listado en la web).
- Qué llegó: ____ (copiar el `message` real).
- Posible causa: a confirmar; si responde 201, la API permite emails duplicados.

**ACC-P01 | GET getUserDetailByEmail**
- Qué pedimos: consultar los datos de una cuenta enviando solo el email.
- Qué esperábamos: 200 con los datos de la cuenta.
- Qué llegó: ____
- Posible causa: según la web, este endpoint recibe solo `email`, sin contraseña ni sesión. Riesgo a confirmar: quien conozca un email obtiene nombre, dirección y otros datos personales de esa cuenta.

**ACC-N02 | DELETE deleteAccount – cuenta ya eliminada**
- Qué pedimos: eliminar dos veces la misma cuenta.
- Qué esperábamos: 404 en el segundo intento (caso no listado en la web).
- Qué llegó: ____
- Posible causa: a confirmar el texto real del mensaje.

## Observaciones de la ejecución
- **Código HTTP frente a `responseCode`:** según el comportamiento conocido de esta web, las respuestas de error (400, 404, 405) se entregan dentro del cuerpo en `responseCode`, mientras que el status HTTP del Runner puede seguir en 200. Las colecciones validan `responseCode`. Al ejecutar, anota también el status HTTP real: si difiere del código del cuerpo, es un hallazgo a reportar (un cliente que mire solo el status HTTP creería que el error fue un éxito).
- **Datos observados al preparar el reporte (GET productsList y GET brandsList):** el precio llega como texto con prefijo de moneda (por ejemplo `"Rs. 500"`), no como número; las marcas se repiten con distinto `id` (Polo aparece con 6 ids distintos y Madame con 5); y los ids de producto no son consecutivos (faltan, por ejemplo, el 9, 10 y 17). Ninguno rompe un contrato escrito (la web no publica uno), pero conviene registrarlos como observaciones de calidad de datos.
- **Orden de ejecución:** Register crea la cuenta que usan Login y Account. Ejecutar la colección completa y en orden; si se corre una carpeta suelta, la cuenta puede no existir.
- **Cuenta compartida:** todos los usuarios de la colección comparten mahestrella@hotmail.com / 12345 (variables `email` y `password` del entorno). No ejecutar dos corridas a la vez.
- **Datos de prueba:** ACC-P04 elimina la cuenta al final; REG-P00 la limpia al inicio por si quedó de una corrida anterior.

## Evidencia
Ver `Evidencias-Api-Flujos.docx` (capturas del Runner por carpeta).
