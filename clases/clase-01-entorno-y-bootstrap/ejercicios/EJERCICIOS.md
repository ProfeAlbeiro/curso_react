# Ejercicios - Clase 01

1. **Tarjeta de presentacion con Bootstrap.**
   Crea un componente nuevo `src/components/common/TarjetaPresentacion.jsx`
   que muestre, dentro de una `card` de Bootstrap, tu nombre, una foto
   (puede ser un icono de `bootstrap-icons`) y una frase corta. Muestralo
   temporalmente en `App.jsx` para verlo en el navegador.

2. **Practica de clases de utilidad.**
   Usando solo clases de Bootstrap (sin escribir CSS propio), logra que la
   tarjeta del ejercicio anterior quede centrada en la pantalla, tanto
   vertical como horizontalmente. Pista: `d-flex`, `justify-content-center`,
   `align-items-center`, `vh-100`.

3. **Icono + boton.**
   Agrega un boton `btn btn-primary` con un icono de `bootstrap-icons` a la
   izquierda del texto (por ejemplo `bi-rocket-takeoff`) y otro
   `btn btn-outline-secondary` al lado.

4. **Investiga:** ¿Que diferencia hay entre instalar Bootstrap como paquete de
   npm (lo que hicimos) y usarlo desde un CDN con una etiqueta `<link>` en el
   `index.html`? Escribe 3 lineas explicando cuando usarias cada opcion.

5. **Reto (opcional):** Cambia el color primario de Bootstrap para todo el
   proyecto sobreescribiendo la variable CSS `--bs-primary` en `index.css`.
