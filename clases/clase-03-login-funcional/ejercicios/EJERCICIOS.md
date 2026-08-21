# Ejercicios - Clase 03

1. **Mostrar/ocultar contraseña.**
   Agrega un icono de ojo (`bi-eye` / `bi-eye-slash`) dentro del input de
   contraseña en `LoginPage.jsx` que alterne entre `type="password"` y
   `type="text"`.

2. **Validacion de formato en el frontend.**
   Antes de llamar a `login()`, valida con una expresion regular simple que
   el email tenga formato valido, y muestra un mensaje de error sin llegar a
   golpear el backend si el formato es incorrecto.

3. **Spinner de carga.**
   Reemplaza el texto "Ingresando..." del boton por un spinner de Bootstrap
   (`spinner-border spinner-border-sm`) junto al texto mientras `enviando`
   es `true`.

4. **Cerrar sesion desde cualquier parte.**
   Sin mirar la Clase 04 todavia: ¿que tendrias que hacer para agregar un
   boton de "Cerrar sesion" en `LoginPage.jsx` que llame a `logout()`? (No
   hace falta que tenga sentido en esa pantalla, es para practicar el uso de
   `useAuth()`).

5. **Investiga:** ¿Que pasaria si guardaramos el token JWT en una cookie en
   vez de en `localStorage`? Menciona una ventaja y una desventaja de cada
   enfoque.
