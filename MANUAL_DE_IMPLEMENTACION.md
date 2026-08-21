# Manual de implementacion del curso

Este manual reune, en un solo lugar, **que archivos crear (o editar) en cada
clase** y en que orden. Es un resumen rapido de consulta; la explicacion
detallada de cada archivo (que hace, por que existe, como se conecta con los
demas) esta en el `README.md` de cada carpeta dentro de `clases/`.

Convenciones usadas abajo:
- `crear` = archivo nuevo que no existia antes de esa clase.
- `editar` = archivo que ya existia (de una clase anterior) y se modifica.
- Todas las rutas son relativas a la raiz del repositorio.
- Cada clase tiene al final un bloque **"Como ejecutar y verificar"** con el
  comando exacto para probar lo que se construyo en esa clase.

---

## Como ejecutar el proyecto completo

Esto es lo unico que necesitas para dejar corriendo TODO el proyecto ya
terminado (backend + frontend). Hazlo una vez al principio; despues, en cada
clase, solo necesitas los comandos puntuales de la seccion "Como ejecutar y
verificar" de esa clase.

```bash
# 1) Enciende MySQL desde el Panel de Control de XAMPP

# 2) Crea la base de datos y la tabla "usuarios" (una sola vez)
"C:\xampp\mysql\bin\mysql.exe" -u root < database/inventario_react.sql

# 3) Instala las dependencias de backend y frontend (una sola vez)
npm run install:all

# 4) Crea el usuario administrador de prueba (una sola vez)
npm run seed

# 5) Levanta backend (puerto 4000) y frontend (puerto 5173) juntos
npm run dev
```

Con `npm run dev` corriendo, abre `http://localhost:5173/login` e inicia
sesion con `admin@inventario.com` / `Admin123!`.

Si prefieres levantar cada parte por separado (util para ver los logs de
cada una sin mezclarlos):

```bash
npm run backend:dev    # solo el backend, http://localhost:4000
npm run frontend:dev   # solo el frontend, http://localhost:5173
```

Para detener cualquiera de estos procesos, usa `Ctrl + C` en la terminal
donde esta corriendo.

---

## Clase 01 - Entorno y Bootstrap

Carpeta: [`clases/clase-01-entorno-y-bootstrap/`](clases/clase-01-entorno-y-bootstrap/README.md)

Comandos:
```bash
npm create vite@latest frontend -- --template react
cd frontend && npm install
npm install bootstrap bootstrap-icons react-router-dom axios
```

Archivos:

| Accion | Archivo |
|--------|---------|
| editar | `frontend/index.html` |
| editar | `frontend/src/main.jsx` |
| editar | `frontend/src/index.css` |

**Como ejecutar y verificar:**
```bash
cd frontend
npm run dev
```
Abre `http://localhost:5173`. Verifica: no hay errores en la consola del
navegador y los estilos de Bootstrap se ven aplicados (botones con color,
fuente distinta a la de HTML por defecto).

---

## Clase 02 - Base de datos y backend

Carpeta: [`clases/clase-02-base-datos-y-backend/`](clases/clase-02-base-datos-y-backend/README.md)

Comandos:
```bash
mkdir backend && cd backend && npm init -y
npm install express mysql2 bcryptjs jsonwebtoken cors dotenv
npm install --save-dev nodemon
```

Archivos:

| Accion | Archivo |
|--------|---------|
| crear | `database/inventario_react.sql` |
| crear | `backend/.env.example` (y copiarlo como `backend/.env`) |
| crear | `backend/src/config/db.js` |
| crear | `backend/src/middlewares/verificarToken.js` |
| crear | `backend/src/controllers/auth.controller.js` |
| crear | `backend/src/routes/auth.routes.js` |
| crear | `backend/src/server.js` |
| crear | `backend/seed.js` |
| editar | `backend/package.json` (scripts `start`, `dev`, `seed`) |

**Como ejecutar y verificar:**
```bash
cd backend
npm run seed        # crea el usuario admin@inventario.com
npm run dev          # levanta el servidor en http://localhost:4000

# en otra terminal, prueba el login:
curl -X POST http://localhost:4000/api/auth/login \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"admin@inventario.com\",\"password\":\"Admin123!\"}"
```
Verifica: la consola muestra `Servidor backend escuchando en http://localhost:4000`
y el `curl` responde con un `token` y los datos del `usuario`.

---

## Clase 03 - Login funcional

Carpeta: [`clases/clase-03-login-funcional/`](clases/clase-03-login-funcional/README.md)

Archivos:

| Accion | Archivo |
|--------|---------|
| crear | `frontend/src/api/axiosClient.js` |
| crear | `frontend/src/api/authService.js` |
| crear | `frontend/src/context/AuthContext.jsx` |
| editar | `frontend/src/main.jsx` (envolver `<App />` con `<AuthProvider>`) |
| crear | `frontend/src/pages/LoginPage.jsx` |

**Como ejecutar y verificar:**
```bash
# desde la raiz del repo, con el backend de la Clase 02 ya funcionando
npm run dev
```
Abre `http://localhost:5173/login`. Verifica: iniciar sesion con
`admin@inventario.com` / `Admin123!` no muestra error (aunque todavia no
haya dashboard al que redirigir, no debe fallar la peticion); con una
contraseña incorrecta debe aparecer el mensaje de error en rojo.

---

## Clase 04 - Dashboard y rutas protegidas

Carpeta: [`clases/clase-04-dashboard-y-rutas/`](clases/clase-04-dashboard-y-rutas/README.md)

Archivos:

| Accion | Archivo |
|--------|---------|
| crear | `frontend/src/routes/ProtectedRoute.jsx` |
| crear | `frontend/src/layouts/DashboardLayout.jsx` |
| crear | `frontend/src/components/common/Sidebar.jsx` |
| crear | `frontend/src/components/common/Topbar.jsx` |
| crear | `frontend/src/pages/DashboardHome.jsx` |
| crear | `frontend/src/pages/NotFoundPage.jsx` |
| editar | `frontend/src/App.jsx` (define todas las rutas con `<Routes>`/`<Route>`) |

**Como ejecutar y verificar:**
```bash
npm run dev
```
Verifica dos casos en el navegador:
1. Sin iniciar sesion, entra directo a `http://localhost:5173/dashboard`
   -> debe redirigirte a `/login`.
2. Inicia sesion -> debes ver el Sidebar, el Topbar y la tarjeta de
   bienvenida de `DashboardHome`.

---

## Clase 05 - CRUD de usuarios

Carpeta: [`clases/clase-05-crud-usuarios/`](clases/clase-05-crud-usuarios/README.md)

Archivos:

| Accion | Archivo |
|--------|---------|
| crear | `frontend/src/data/mockUsuarios.js` |
| crear | `frontend/src/hooks/useCrudSimulado.js` |
| crear | `frontend/src/components/common/EstadoBadge.jsx` |
| crear | `frontend/src/components/common/ConfirmModal.jsx` |
| crear | `frontend/src/components/usuarios/UsuarioFormModal.jsx` |
| crear | `frontend/src/pages/UsuariosPage.jsx` |
| editar | `frontend/src/components/common/Sidebar.jsx` (agregar opcion "Usuarios") |
| editar | `frontend/src/App.jsx` (agregar ruta `/dashboard/usuarios`) |

**Como ejecutar y verificar:**
```bash
npm run dev
```
En `http://localhost:5173/dashboard/usuarios`: crea un usuario, editalo,
desactivalo (debe cambiar a badge gris "Inactivo") y recarga la pagina
(F5) para confirmar que los cambios se mantienen (quedaron en `localStorage`).

---

## Clase 06 - CRUD de categorias y subcategorias

Carpeta: [`clases/clase-06-crud-categorias-subcategorias/`](clases/clase-06-crud-categorias-subcategorias/README.md)

Archivos:

| Accion | Archivo |
|--------|---------|
| crear | `frontend/src/data/mockCategorias.js` |
| crear | `frontend/src/data/mockSubcategorias.js` |
| crear | `frontend/src/components/categorias/CategoriaFormModal.jsx` |
| crear | `frontend/src/components/subcategorias/SubcategoriaFormModal.jsx` |
| crear | `frontend/src/pages/CategoriasPage.jsx` |
| crear | `frontend/src/pages/SubcategoriasPage.jsx` |
| editar | `frontend/src/components/common/Sidebar.jsx` (agregar "Categorias" y "Subcategorias") |
| editar | `frontend/src/App.jsx` (agregar rutas `/dashboard/categorias` y `/dashboard/subcategorias`) |

**Como ejecutar y verificar:**
```bash
npm run dev
```
En `http://localhost:5173/dashboard/categorias`, crea una categoria; en
`/dashboard/subcategorias`, crea una subcategoria bajo esa categoria.
Despues desactiva la categoria y vuelve a abrir el formulario de
subcategorias: esa categoria debe verse deshabilitada con "(inactiva)".

---

## Clase 07 - CRUD de productos

Carpeta: [`clases/clase-07-crud-productos/`](clases/clase-07-crud-productos/README.md)

Archivos:

| Accion | Archivo |
|--------|---------|
| crear | `frontend/src/data/mockProductos.js` |
| crear | `frontend/src/components/productos/ProductoFormModal.jsx` |
| crear | `frontend/src/pages/ProductosPage.jsx` |
| editar | `frontend/src/components/common/Sidebar.jsx` (agregar opcion "Productos") |
| editar | `frontend/src/App.jsx` (agregar ruta `/dashboard/productos`) |

**Como ejecutar y verificar:**
```bash
npm run dev
```
En `http://localhost:5173/dashboard/productos`: crea un producto con
stock `0` y confirma que se pinte en rojo en la tabla; el precio debe verse
formateado como moneda (ej. `$ 2.450.000`).

---

## Clase 08 - Integracion final (ejercicio: modulo "Marcas")

Carpeta: [`clases/clase-08-integracion-final/`](clases/clase-08-integracion-final/README.md)

Archivos (ejercicio final, el estudiante los crea sin ayuda):

| Accion | Archivo |
|--------|---------|
| crear | `frontend/src/data/mockMarcas.js` |
| crear | `frontend/src/components/marcas/MarcaFormModal.jsx` |
| crear | `frontend/src/pages/MarcasPage.jsx` |
| editar | `frontend/src/components/common/Sidebar.jsx` (agregar opcion "Marcas") |
| editar | `frontend/src/App.jsx` (agregar ruta `/dashboard/marcas`) |

**Como ejecutar y verificar:**
```bash
npm run dev
```
Recorre la checklist final del README de esta clase (MySQL encendido, login
funcionando, las 4 gestiones con CRUD + activar/desactivar, sesion protegida)
y confirma que `http://localhost:5173/dashboard/marcas` funciona igual que
los demas modulos.

---

## Vista rapida: todos los archivos del proyecto por clase

```
Clase 01  frontend/index.html
          frontend/src/main.jsx
          frontend/src/index.css

Clase 02  database/inventario_react.sql
          backend/.env.example
          backend/src/config/db.js
          backend/src/middlewares/verificarToken.js
          backend/src/controllers/auth.controller.js
          backend/src/routes/auth.routes.js
          backend/src/server.js
          backend/seed.js

Clase 03  frontend/src/api/axiosClient.js
          frontend/src/api/authService.js
          frontend/src/context/AuthContext.jsx
          frontend/src/pages/LoginPage.jsx

Clase 04  frontend/src/routes/ProtectedRoute.jsx
          frontend/src/layouts/DashboardLayout.jsx
          frontend/src/components/common/Sidebar.jsx
          frontend/src/components/common/Topbar.jsx
          frontend/src/pages/DashboardHome.jsx
          frontend/src/pages/NotFoundPage.jsx
          frontend/src/App.jsx

Clase 05  frontend/src/data/mockUsuarios.js
          frontend/src/hooks/useCrudSimulado.js
          frontend/src/components/common/EstadoBadge.jsx
          frontend/src/components/common/ConfirmModal.jsx
          frontend/src/components/usuarios/UsuarioFormModal.jsx
          frontend/src/pages/UsuariosPage.jsx

Clase 06  frontend/src/data/mockCategorias.js
          frontend/src/data/mockSubcategorias.js
          frontend/src/components/categorias/CategoriaFormModal.jsx
          frontend/src/components/subcategorias/SubcategoriaFormModal.jsx
          frontend/src/pages/CategoriasPage.jsx
          frontend/src/pages/SubcategoriasPage.jsx

Clase 07  frontend/src/data/mockProductos.js
          frontend/src/components/productos/ProductoFormModal.jsx
          frontend/src/pages/ProductosPage.jsx

Clase 08  frontend/src/data/mockMarcas.js          (ejercicio)
          frontend/src/components/marcas/MarcaFormModal.jsx  (ejercicio)
          frontend/src/pages/MarcasPage.jsx        (ejercicio)
```

> Nota: en este repositorio, `Sidebar.jsx` y `App.jsx` ya contienen TODAS las
> rutas del dashboard (se construyeron completas desde el inicio como
> referencia funcional). Si estas dictando el curso clase por clase, edita
> esos dos archivos de forma incremental: agrega solo la opcion/ruta del
> modulo que corresponde a la clase que estas dictando, no todo de una vez.
