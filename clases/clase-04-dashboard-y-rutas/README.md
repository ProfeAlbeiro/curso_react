# Clase 04 - Dashboard, layout y rutas protegidas

## Objetivo

Construir el "esqueleto" visual del panel de administracion (sidebar +
barra superior) y proteger las rutas del dashboard para que solo se puedan
ver si hay una sesion activa.

## Paso a paso: que hacer y que archivos crear

- [ ] 1. Crea la carpeta `frontend/src/routes/` y dentro
      **`ProtectedRoute.jsx`**: usa `useAuth()` para redirigir a `/login`
      con `<Navigate />` si no hay sesion, o mostrar `<Outlet />` si si la hay.
- [ ] 2. Crea la carpeta `frontend/src/layouts/` y dentro
      **`DashboardLayout.jsx`**: estructura con `Sidebar` a la izquierda y
      `Topbar` + `<Outlet />` a la derecha.
- [ ] 3. Crea **`frontend/src/components/common/Sidebar.jsx`**: recorre un
      arreglo de opciones de menu con `.map()` y usa `NavLink` para resaltar
      la ruta activa.
- [ ] 4. Crea **`frontend/src/components/common/Topbar.jsx`**: muestra el
      nombre/rol del usuario (`useAuth()`) y el boton "Salir" (`logout()`).
- [ ] 5. Crea **`frontend/src/pages/DashboardHome.jsx`**: pagina de
      bienvenida con tarjetas resumen.
- [ ] 6. Crea **`frontend/src/pages/NotFoundPage.jsx`**: pagina para
      cualquier URL que no coincida con ninguna ruta.
- [ ] 7. Edita **`frontend/src/App.jsx`**: define todas las rutas con
      `<Routes>`/`<Route>`, envolviendo `/dashboard` y sus sub-rutas dentro
      de `<Route element={<ProtectedRoute />}>`.
- [ ] 8. Prueba entrando directo a `/dashboard` sin sesion (debe redirigir a
      `/login`) y despues de iniciar sesion (debe mostrar el dashboard).

Archivos que creas o editas en esta clase (todos con el encabezado
`Pertenece a: Clase 04` en su primera linea):

```
frontend/src/routes/ProtectedRoute.jsx
frontend/src/layouts/DashboardLayout.jsx
frontend/src/components/common/Sidebar.jsx
frontend/src/components/common/Topbar.jsx
frontend/src/pages/DashboardHome.jsx
frontend/src/pages/NotFoundPage.jsx
frontend/src/App.jsx
```

## 1. Archivos nuevos de esta clase

```
frontend/src/
├── routes/
│   └── ProtectedRoute.jsx      Redirige a /login si no hay sesion
├── layouts/
│   └── DashboardLayout.jsx      Sidebar + Topbar + contenido de la pagina
├── components/common/
│   ├── Sidebar.jsx               Menu lateral de navegacion
│   └── Topbar.jsx                 Barra superior con usuario y boton "Salir"
├── pages/
│   └── DashboardHome.jsx          Pagina de bienvenida ("/dashboard")
└── App.jsx                        Aqui se conectan todas las rutas
```

## 2. `ProtectedRoute.jsx`: el guardian de rutas

Revisa [`frontend/src/routes/ProtectedRoute.jsx`](../../frontend/src/routes/ProtectedRoute.jsx).
Usa dos piezas de react-router-dom:

- `<Outlet />`: renderiza la ruta hija que corresponda (en nuestro caso,
  `DashboardLayout` con todo lo que hay dentro).
- `<Navigate to="/login" />`: redirige automaticamente si `estaAutenticado`
  (que viene de `useAuth()`, Clase 03) es `false`.

Mientras `cargando` es `true` (se esta revisando si habia sesion guardada en
`localStorage`), se muestra un spinner en vez de parpadear hacia `/login`.

## 3. `App.jsx`: como se "anidan" las rutas

Revisa [`frontend/src/App.jsx`](../../frontend/src/App.jsx). La parte clave:

```jsx
<Route element={<ProtectedRoute />}>
  <Route path="/dashboard" element={<DashboardLayout />}>
    <Route index element={<DashboardHome />} />
    <Route path="usuarios" element={<UsuariosPage />} />
    ...
  </Route>
</Route>
```

Esto significa: "todas las rutas dentro de este bloque solo se muestran si
`ProtectedRoute` deja pasar". Y dentro de `/dashboard`, cada sub-ruta
(`usuarios`, `categorias`...) se renderiza dentro del `<Outlet />` de
`DashboardLayout`, que a su vez esta dentro del `<Outlet />` de
`ProtectedRoute`. Son "muñecas rusas" de layouts.

## 4. `DashboardLayout.jsx`, `Sidebar.jsx` y `Topbar.jsx`

- [`DashboardLayout.jsx`](../../frontend/src/layouts/DashboardLayout.jsx)
  arma la estructura con Flexbox de Bootstrap: `Sidebar` a la izquierda,
  y a la derecha una columna con `Topbar` arriba y el contenido (`<Outlet />`)
  abajo.
- [`Sidebar.jsx`](../../frontend/src/components/common/Sidebar.jsx) recorre
  un arreglo `opcionesMenu` con `.map()` para generar los links, en vez de
  repetir el mismo `<NavLink>` 5 veces. Usa `NavLink` (no `Link`) porque
  sabe pintar la clase `active` cuando la URL coincide.
- [`Topbar.jsx`](../../frontend/src/components/common/Topbar.jsx) muestra el
  nombre/rol del usuario (desde `useAuth()`) y el boton para cerrar sesion,
  que llama a `logout()` y redirige a `/login`.

## 5. Probar la proteccion de rutas

1. Sin iniciar sesion, entra directo a `http://localhost:5173/dashboard`:
   deberias terminar en `/login`.
2. Inicia sesion con `admin@inventario.com` / `Admin123!`.
3. Ahora si deberias ver el dashboard con el sidebar y la tarjeta de
   bienvenida.
4. Dale clic a "Salir": vuelves a `/login` y si intentas ir de nuevo a
   `/dashboard` a mano por la URL, te vuelve a mandar a `/login`.

## Resumen de la clase

- `ProtectedRoute` centraliza la logica de "¿puede este usuario ver esto?".
- Las rutas anidadas de react-router-dom permiten compartir un layout
  (sidebar + topbar) entre varias paginas sin repetir codigo.
- `NavLink` resalta automaticamente la seccion activa del menu.

Siguiente clase: [Clase 05 - CRUD de usuarios](../clase-05-crud-usuarios/README.md)
