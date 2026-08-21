# Ejercicios - Clase 08

1. **Completa el modulo de Marcas** descrito en el punto 5 del README de esta
   clase. Es el ejercicio principal del curso: repite, sin copiar y pegar a
   ciegas, el mismo patron que ya usaste en Categorias.

2. **Pagina de perfil.**
   Crea `/dashboard/perfil` que llame a `obtenerPerfil()`
   (`authService.js`) para traer los datos del usuario logueado desde el
   backend (ruta protegida `/api/auth/perfil`) y los muestre en una tarjeta.

3. **Manejo global de errores de red.**
   Si el backend esta apagado y el usuario intenta iniciar sesion, hoy se
   muestra un mensaje generico. Mejora `axiosClient.js` agregando un
   interceptor de **respuesta** que detecte cuando no hay conexion con el
   servidor y homogenice el mensaje de error.

4. **Variables de entorno en el frontend.**
   Crea un archivo `frontend/.env` con `VITE_API_URL=http://localhost:4000/api`
   y actualiza `axiosClient.js` para leerlo con `import.meta.env.VITE_API_URL`
   en vez de tenerlo escrito directo en el codigo.

5. **Repaso oral/escrito:** sin mirar el codigo, explica con tus palabras (a
   un compañero, o por escrito) el camino completo que sigue un clic en
   "Iniciar sesion" hasta que aparece el dashboard. Si te trabas en algun
   paso, es la señal de que hay que repasar esa clase.
