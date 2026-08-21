# Ejercicios - Clase 05

1. **Buscador de usuarios.**
   Agrega un `<input>` de tipo texto arriba de la tabla en `UsuariosPage.jsx`
   que filtre la lista por nombre o correo a medida que el usuario escribe
   (usa `useState` para el texto de busqueda y `.filter()` sobre `usuarios`).

2. **Evitar correos duplicados.**
   En `UsuariosPage.jsx`, antes de llamar a `agregar()`, valida que no exista
   ya un usuario con el mismo email en la lista. Si existe, muestra un
   `alert` de Bootstrap con el error en vez de guardar.

3. **Contador de usuarios activos/inactivos.**
   Agrega, arriba de la tabla, dos `badge` de Bootstrap que muestren cuantos
   usuarios estan activos y cuantos inactivos (usa `.filter().length` sobre
   `usuarios`).

4. **Confirmar tambien la creacion.**
   ¿Que pasaria si quisieras usar `ConfirmModal` tambien para pedir
   confirmacion antes de crear un usuario? Piensa (no hace falta
   implementarlo) por que normalmente NO se pide confirmacion para crear,
   pero si para desactivar.

5. **Reto:** Convierte `useCrudSimulado` para que tambien acepte una funcion
   de validacion opcional (`validar(datosNuevoRegistro, listaActual)`) que se
   ejecute dentro de `agregar()` antes de insertar, y lance un error si la
   validacion falla.
