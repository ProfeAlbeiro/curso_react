# Clase 01 - Entorno de desarrollo, Vite y Bootstrap

## Objetivo

Dejar el entorno de trabajo listo: un proyecto React creado con **Vite** (una
herramienta de automatizacion que arma todo el "esqueleto" del proyecto en
segundos) y **Bootstrap** instalado y funcionando, entendiendo la estructura
de carpetas con la que vamos a trabajar durante todo el curso.

## Paso a paso: que hacer y que archivos crear

- [ ] 1. Verifica que tengas Node.js instalado: `node -v` (18 o superior).
- [ ] 2. Desde la raiz del repositorio, crea el proyecto de React con Vite:
      `npm create vite@latest frontend -- --template react`
- [ ] 3. Entra a la carpeta e instala las dependencias base: `cd frontend && npm install`
- [ ] 4. Instala las librerias del curso:
      `npm install bootstrap bootstrap-icons react-router-dom axios`
- [ ] 5. Crea/edita **`frontend/src/main.jsx`**: importa el CSS y el JS de
      Bootstrap y de bootstrap-icons, antes de tu propio `index.css`.
- [ ] 6. Crea/edita **`frontend/src/index.css`**: estilos globales minimos
      (quitar margen del `body`, fondo gris claro, clase `.login-wrapper`).
- [ ] 7. Edita **`frontend/index.html`**: cambia el `<title>` por
      "Inventario React".
- [ ] 8. Borra los archivos que trae la plantilla por defecto y no vamos a
      usar: `src/App.css`, `src/assets/react.svg`, `src/assets/vite.svg`.
- [ ] 9. Corre `npm run dev` dentro de `frontend/` y confirma que
      `http://localhost:5173` carga sin errores en la consola del navegador.

Archivos que tocas en esta clase (todos con el encabezado
`Pertenece a: Clase 01` en su primera linea):

```
frontend/index.html
frontend/src/main.jsx
frontend/src/index.css
```

## 1. Requisitos previos

- Node.js instalado (`node -v` deberia mostrar version 18 o superior).
- XAMPP instalado (lo usaremos desde la Clase 02 en adelante).
- Editor de codigo (VS Code recomendado).

## 2. Comandos de automatizacion usados para crear el proyecto

Estos son los comandos que se ejecutaron para generar `frontend/` (no hace
falta repetirlos si ya clonaste este repositorio, pero es clave entenderlos
porque los vas a volver a usar en tus propios proyectos):

```bash
# Crea un proyecto de React nuevo usando la plantilla oficial de React
# dentro de la carpeta "frontend". "create-vite" es un generador de proyectos:
# automatiza crear package.json, configurar Vite, index.html, etc.
npm create vite@latest frontend -- --template react

# Entra a la carpeta e instala las dependencias que trae la plantilla
cd frontend
npm install

# Instala las librerias que vamos a usar en todo el curso:
# - bootstrap y bootstrap-icons: estilos y iconos
# - react-router-dom: manejo de rutas (login, dashboard, etc)
# - axios: para hacer peticiones HTTP al backend
npm install bootstrap bootstrap-icons react-router-dom axios
```

> Vite es la herramienta de "scaffolding" (automatizacion de arranque) que
> usamos en este curso. Alternativas como Create React App existen, pero Vite
> es mas rapido y es el estandar actual para proyectos nuevos de React.

## 3. Estructura de carpetas de `frontend/src`

```
src/
├── main.jsx        Punto de entrada: monta React en el HTML
├── App.jsx         Define las rutas de la aplicacion (lo vemos en clase 04)
├── index.css        Estilos globales minimos (Bootstrap hace el resto)
├── api/             Funciones que hablan con el backend (axios)
├── context/         Estado global compartido (sesion del usuario)
├── routes/          Componentes que protegen rutas privadas
├── layouts/          "Esqueletos" visuales compartidos (sidebar + topbar)
├── components/      Piezas reutilizables de UI (modales, tablas, botones)
├── data/            Datos simulados (mock) para las pantallas de gestion
├── hooks/           Logica reutilizable (el CRUD simulado, por ejemplo)
└── pages/           Una pagina completa por cada ruta (Login, Dashboard...)
```

Vamos a ir llenando cada una de estas carpetas a lo largo del curso.

## 4. Como se activa Bootstrap en el proyecto

Revisa [`frontend/src/main.jsx`](../../frontend/src/main.jsx). Ahi se
importan, en este orden:

1. `bootstrap/dist/css/bootstrap.min.css` -> todas las clases de utilidades y
   componentes de Bootstrap (`container`, `btn`, `card`, `table`, etc).
2. `bootstrap-icons/font/bootstrap-icons.css` -> iconos (`<i className="bi bi-house">`).
3. `bootstrap/dist/js/bootstrap.bundle.min.js` -> el JavaScript que necesitan
   componentes interactivos de Bootstrap (dropdowns, collapse del navbar).
4. `./index.css` -> nuestros propios ajustes, cargados al final para poder
   sobreescribir algun detalle puntual de Bootstrap si hace falta.

Importarlos en `main.jsx` (y no en `index.html`) es la forma recomendada en
proyectos con Vite/Webpack: asi el empaquetador optimiza y junta todo el CSS
en un solo archivo al hacer `npm run build`.

## 5. Automatizacion para correr el proyecto

Desde la raiz del repositorio (`REACT/`) existe un `package.json` con
scripts que automatizan tareas repetitivas (ver
[`package.json`](../../package.json)):

```bash
npm run install:all   # instala dependencias de backend y frontend de una vez
npm run frontend:dev  # levanta solo el frontend (http://localhost:5173)
npm run dev           # levanta backend + frontend juntos (usa "concurrently")
```

Por ahora, como el backend todavia no existe, corre solo:

```bash
cd frontend
npm run dev
```

Y abre `http://localhost:5173` en el navegador.

## Resumen de la clase

- Vite genera el esqueleto de un proyecto React con un solo comando.
- Bootstrap se importa una sola vez en `main.jsx` y queda disponible en toda
  la app.
- Ya tenemos la estructura de carpetas que vamos a usar durante el curso.

Siguiente clase: [Clase 02 - Base de datos y backend](../clase-02-base-datos-y-backend/README.md)
