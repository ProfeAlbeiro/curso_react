# Clase 08 - Integracion final y repaso general

## Objetivo

Repasar como encajan todas las piezas del curso, levantar el proyecto
completo con un solo comando, y dejar una checklist para verificar que todo
funciona de punta a punta.

## Paso a paso: que hacer en esta clase

- [ ] 1. Enciende MySQL en XAMPP y confirma que la base `inventario_react`
      exista (Clase 02).
- [ ] 2. Desde la raiz del repo corre `npm run install:all` y `npm run seed`
      una sola vez.
- [ ] 3. Corre `npm run dev` y verifica cada punto de la checklist de la
      seccion 4 mas abajo.
- [ ] 4. Como ejercicio final, crea el modulo **Marcas** completo (ver
      seccion 5): esto significa crear, sin copiar a ciegas, los mismos
      tipos de archivo que ya construiste en la Clase 06 pero para
      `marcas`.

Archivos que creas en el ejercicio final de esta clase (usa el encabezado
`Pertenece a: Clase 08` en su primera linea):

```
frontend/src/data/mockMarcas.js
frontend/src/components/marcas/MarcaFormModal.jsx
frontend/src/pages/MarcasPage.jsx
```

Y ademas editas (ya existentes, de la Clase 04):

```
frontend/src/components/common/Sidebar.jsx   (agregar la opcion "Marcas")
frontend/src/App.jsx                          (agregar la ruta /dashboard/marcas)
```

## 1. Mapa completo del proyecto

```
REACT/
├── database/inventario_react.sql   Crea la base de datos y la tabla usuarios
│
├── backend/                         SOLO se usa para el login
│   ├── .env                          Conexion a MySQL + secreto JWT
│   ├── seed.js                       Crea el usuario admin con password encriptada
│   └── src/
│       ├── config/db.js               Pool de conexiones MySQL
│       ├── middlewares/verificarToken.js
│       ├── controllers/auth.controller.js
│       ├── routes/auth.routes.js
│       └── server.js                  Arranca Express
│
└── frontend/                        Toda la interfaz (React + Bootstrap)
    └── src/
        ├── main.jsx                    Bootstrap + Router + AuthProvider
        ├── App.jsx                      Todas las rutas de la app
        ├── api/                         axiosClient.js, authService.js
        ├── context/AuthContext.jsx      Sesion global del usuario
        ├── routes/ProtectedRoute.jsx    Protege el dashboard
        ├── layouts/DashboardLayout.jsx  Sidebar + Topbar + contenido
        ├── hooks/useCrudSimulado.js     CRUD generico con localStorage
        ├── data/                        mockUsuarios, mockCategorias, mockSubcategorias, mockProductos
        ├── components/                  Modales de formulario + piezas comunes
        └── pages/                       LoginPage, DashboardHome, UsuariosPage, CategoriasPage, SubcategoriasPage, ProductosPage
```

## 2. Flujo completo de la aplicacion

1. El usuario entra a `/login` -> llena el formulario -> `LoginPage.jsx`
   llama a `login()` del `AuthContext` -> este llama a `authService.js` ->
   que llama al backend (`POST /api/auth/login`) -> el backend consulta MySQL
   y compara la contraseña con `bcrypt.compare`.
2. Si es correcto, el backend devuelve un `token` JWT + los datos del
   usuario. El frontend los guarda en `localStorage` y en el `AuthContext`.
3. El usuario es redirigido a `/dashboard`. `ProtectedRoute` verifica
   `estaAutenticado` y deja pasar.
4. Dentro del dashboard, cada modulo (Usuarios, Categorias, Subcategorias,
   Productos) usa `useCrudSimulado` para manejar sus datos **en el
   navegador**, sin volver a tocar el backend ni la base de datos.

## 3. Levantar todo con un solo comando

Desde la raiz del repositorio:

```bash
npm run install:all   # una sola vez
npm run seed           # una sola vez (crea el usuario admin)
npm run dev             # backend + frontend juntos
```

Esto usa la libreria `concurrently` (ver
[`package.json`](../../package.json) de la raiz) para correr
`backend:dev` (nodemon) y `frontend:dev` (Vite) al mismo tiempo, con la
salida de cada uno diferenciada por color en la consola.

## 4. Checklist final

- [ ] MySQL (XAMPP) esta encendido y la base `inventario_react` existe.
- [ ] `backend/.env` tiene los datos correctos de conexion.
- [ ] `npm run seed` crea (o confirma que ya existe) el usuario admin.
- [ ] El login funciona con credenciales correctas y rechaza las incorrectas.
- [ ] Un usuario con `estado = 0` en la base de datos no puede iniciar sesion.
- [ ] Sin sesion iniciada, `/dashboard` redirige a `/login`.
- [ ] Los 4 modulos (Usuarios, Categorias, Subcategorias, Productos)
      permiten crear, editar y activar/desactivar registros.
- [ ] Los cambios en las tablas simuladas sobreviven a un F5 (localStorage).
- [ ] El boton "Salir" cierra la sesion correctamente.

## 5. Ejercicio final integrador

Agrega un **quinto modulo** completo por tu cuenta: **Marcas**
(`id`, `nombre`, `activo`). Necesitas:

1. `frontend/src/data/mockMarcas.js` con datos iniciales.
2. `frontend/src/components/marcas/MarcaFormModal.jsx` (puedes copiar
   `CategoriaFormModal.jsx` como base).
3. `frontend/src/pages/MarcasPage.jsx` (usa `UsuariosPage.jsx` o
   `CategoriasPage.jsx` como referencia).
4. Agregar "Marcas" al `Sidebar.jsx` y a las rutas en `App.jsx`.
5. **Bonus:** relaciona los productos con una marca (`marcaId`), igual que
   se relacionan con una subcategoria en la Clase 07.

## 6. Buenas practicas para llevar este proyecto mas alla

- Nunca subas el archivo `backend/.env` a un repositorio publico (ya esta en
  `.gitignore`); en produccion, cambia `JWT_SECRET` por un valor largo y
  aleatorio.
- Si algun dia conectas las gestiones (usuarios, categorias, etc) a una base
  de datos real, reutiliza el mismo patron del backend de la Clase 02:
  controlador + rutas + `verificarToken` para proteger cada endpoint.
- Considera mover la URL del backend (`http://localhost:4000/api`) a una
  variable de entorno de Vite (`import.meta.env.VITE_API_URL`) antes de
  desplegar a produccion.

## Cierre del curso

Con estas 8 clases construiste un frontend completo de un sistema de
inventario: login real contra MySQL con contraseñas encriptadas, rutas
protegidas, y un dashboard con 4 modulos de gestion CRUD simulados en
JavaScript. A partir de aqui, el ejercicio final (modulo de Marcas) es tu
oportunidad de aplicar todo el patron sin ayuda.
