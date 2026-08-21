# Ejercicios - Clase 02

1. **Nuevo endpoint de registro.**
   Crea `POST /api/auth/registro` en `auth.controller.js` y `auth.routes.js`
   que reciba `nombre`, `email` y `password`, encripte la contraseña con
   `bcrypt.hash` y guarde el nuevo usuario en la tabla `usuarios`. Valida que
   el email no exista antes de insertar.

2. **Nuevo campo en la tabla.**
   Agrega una columna `telefono VARCHAR(20)` a la tabla `usuarios` (con
   `ALTER TABLE`) y actualiza `seed.js` para incluirla al crear el usuario
   de prueba.

3. **Probar el rechazo de usuarios desactivados.**
   Cambia manualmente en phpMyAdmin el `estado` del usuario admin a `0` e
   intenta iniciar sesion con curl o Postman. Verifica que el backend
   responda `403` con el mensaje correspondiente. No olvides volver a poner
   `estado = 1` despues.

4. **Ruta protegida nueva.**
   Crea `GET /api/auth/verificar` que use el middleware `verificarToken` y
   simplemente responda `{ valido: true }`. Sirve para que el frontend
   confirme si un token sigue siendo valido.

5. **Investiga:** ¿Por que la consulta SQL en `auth.controller.js` usa `?`
   en vez de concatenar el email directamente en el texto de la consulta?
   Busca el termino "inyeccion SQL" y explica el riesgo con tus palabras.
