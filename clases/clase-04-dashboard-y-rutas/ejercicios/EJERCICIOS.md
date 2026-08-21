# Ejercicios - Clase 04

1. **Nueva seccion en el sidebar.**
   Agrega una opcion "Reportes" al arreglo `opcionesMenu` de `Sidebar.jsx`
   que apunte a `/dashboard/reportes`, crea una pagina `ReportesPage.jsx` muy
   simple (un titulo y un parrafo) y conecta la ruta en `App.jsx`.

2. **Sidebar colapsable en movil.**
   Usando clases de Bootstrap (`d-none d-md-flex` o un `offcanvas`), haz que
   el Sidebar se oculte en pantallas pequeñas y aparezca un boton de
   hamburguesa en el `Topbar` para mostrarlo/ocultarlo.

3. **Redireccion inteligente.**
   Modifica `App.jsx` para que la ruta `/login` redirija automaticamente a
   `/dashboard` si el usuario YA tiene sesion iniciada (hoy, si entras a
   `/login` estando logueado, se muestra el formulario igual).

4. **Ruta protegida por rol (avanzado).**
   Crea una version de `ProtectedRoute` que reciba una prop `rolesPermitidos`
   y redirija a una pagina de "Acceso denegado" si el `usuario.rol` no esta
   en esa lista. No hace falta que la uses en ninguna ruta todavia, solo
   que quede lista.

5. **Investiga:** ¿Por que `ProtectedRoute` usa `<Outlet />` en vez de recibir
   el componente hijo como una prop `children`? Investiga el patron de
   "rutas anidadas" (nested routes) de react-router-dom.
