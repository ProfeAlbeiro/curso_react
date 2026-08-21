# Clase 03 - Conectar el login de React con la API

## Objetivo

Construir la pantalla de login en React y conectarla con el backend de la
Clase 02, usando **Axios** para las peticiones HTTP y el **Context API** de
React para compartir en toda la app quien es el usuario que inicio sesion.

## Paso a paso: que hacer y que archivos crear

- [ ] 1. Con el backend de la Clase 02 corriendo (`npm run dev` en
      `backend/`), crea la carpeta `frontend/src/api/`.
- [ ] 2. Crea **`frontend/src/api/axiosClient.js`**: una instancia de Axios
      con `baseURL` apuntando a `http://localhost:4000/api` y un
      interceptor que agrega el token guardado en `localStorage`.
- [ ] 3. Crea **`frontend/src/api/authService.js`**: funciones
      `iniciarSesion(email, password)` y `obtenerPerfil()` que usan
      `axiosClient`.
- [ ] 4. Crea la carpeta `frontend/src/context/` y dentro
      **`AuthContext.jsx`**: el `AuthProvider`, el estado `usuario`, y las
      funciones `login()` y `logout()` (guardan/borran `token` y `usuario`
      en `localStorage`).
- [ ] 5. Edita **`frontend/src/main.jsx`** para envolver `<App />` con
      `<AuthProvider>` (dentro de `<BrowserRouter>`).
- [ ] 6. Crea **`frontend/src/pages/LoginPage.jsx`**: formulario controlado
      (`email`, `password`) que llama a `login()` del contexto y redirige a
      `/dashboard` si todo sale bien.
- [ ] 7. Prueba el flujo completo: `npm run dev` desde la raiz del repo,
      entra a `http://localhost:5173/login` e inicia sesion con
      `admin@inventario.com` / `Admin123!`.

Archivos que creas en esta clase (todos con el encabezado
`Pertenece a: Clase 03` en su primera linea):

```
frontend/src/api/axiosClient.js
frontend/src/api/authService.js
frontend/src/context/AuthContext.jsx
frontend/src/pages/LoginPage.jsx
```

## 1. Archivos nuevos de esta clase

```
frontend/src/
├── api/
│   ├── axiosClient.js    Instancia de Axios apuntando al backend
│   └── authService.js     Funciones iniciarSesion() y obtenerPerfil()
├── context/
│   └── AuthContext.jsx    Estado global de sesion (usuario, login, logout)
└── pages/
    └── LoginPage.jsx       Formulario de login
```

## 2. `axiosClient.js`: un solo lugar para configurar las peticiones

Revisa [`frontend/src/api/axiosClient.js`](../../frontend/src/api/axiosClient.js).
En vez de escribir `http://localhost:4000/api/...` en cada archivo, creamos
una instancia de Axios con esa URL ya configurada (`baseURL`).

Tambien tiene un **interceptor**: una funcion que se ejecuta automaticamente
antes de CADA peticion, y le agrega el token guardado en `localStorage` al
header `Authorization`. Asi no hay que repetir ese codigo en cada llamada.

## 3. `authService.js`: funciones, no peticiones sueltas

[`frontend/src/api/authService.js`](../../frontend/src/api/authService.js)
expone `iniciarSesion(email, password)` y `obtenerPerfil()`. Los componentes
llaman a estas funciones (mas faciles de leer) en vez de usar `axiosClient`
directamente.

## 4. `AuthContext.jsx`: compartir la sesion sin "prop drilling"

Este es el archivo mas importante de la clase:
[`frontend/src/context/AuthContext.jsx`](../../frontend/src/context/AuthContext.jsx).

Puntos clave:

- `createContext(null)` crea la "caja" compartida.
- `AuthProvider` envuelve toda la app (se conecta en
  [`main.jsx`](../../frontend/src/main.jsx)) y guarda el `usuario` actual en
  un `useState`.
- Al arrancar la app, un `useEffect` revisa si ya hay `token`/`usuario`
  guardados en `localStorage` (por ejemplo, si recargaste la pagina con F5) y
  restaura la sesion sin pedir login de nuevo.
- `login(email, password)` llama a `iniciarSesion`, guarda el `token` y el
  `usuario` en `localStorage` **y** en el estado de React (para que la UI
  reaccione al instante).
- `logout()` borra todo.
- `useAuth()` es un hook personalizado para no tener que escribir
  `useContext(AuthContext)` en cada componente: cualquier componente hace
  `const { usuario, login, logout } = useAuth()`.

## 5. `LoginPage.jsx`: el formulario

Revisa [`frontend/src/pages/LoginPage.jsx`](../../frontend/src/pages/LoginPage.jsx).
Flujo cuando el usuario envia el formulario:

1. Se llama a `login(email, password)` del `AuthContext`.
2. Si el backend responde bien, `login()` no lanza error -> navegamos a
   `/dashboard` con `navigate('/dashboard', { replace: true })`.
3. Si el backend responde con error (401, 403, o el servidor esta apagado),
   el `catch` lee `err.response.data.mensaje` (el mensaje que definimos en el
   backend) y lo muestra en un `alert alert-danger` de Bootstrap.
4. Mientras se espera la respuesta, el boton se deshabilita (`enviando`) para
   evitar doble clic.

## 6. Probar el flujo completo

```bash
npm run dev   # desde la raiz del repo: levanta backend + frontend
```

Abre `http://localhost:5173/login` e ingresa con:

```
admin@inventario.com / Admin123!
```

Deberias ser redirigido (por ahora a una ruta que construimos en la Clase 04).

## Resumen de la clase

- Axios centraliza como hablamos con el backend, con el token agregado
  automaticamente en cada peticion.
- El Context API evita pasar el usuario logueado "a mano" por cada
  componente.
- `localStorage` hace que la sesion sobreviva a un refresh de pagina.

Siguiente clase: [Clase 04 - Dashboard y rutas protegidas](../clase-04-dashboard-y-rutas/README.md)
