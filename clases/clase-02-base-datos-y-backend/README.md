# Clase 02 - Base de datos MySQL y backend con Node/Express

## Objetivo

Crear la base de datos `inventario_react` en MySQL (XAMPP), construir una API
minima en Node/Express que valide el login contra esa base de datos, y
entender como se encripta una contraseña con **bcrypt** antes de guardarla.

## Paso a paso: que hacer y que archivos crear

- [ ] 1. Abre el Panel de Control de XAMPP y enciende **MySQL**.
- [ ] 2. Crea **`database/inventario_react.sql`** con el script que crea la
      base de datos y la tabla `usuarios` (ver seccion 2 mas abajo) e
      importalo desde phpMyAdmin o por linea de comandos.
- [ ] 3. Desde la raiz, crea la carpeta `backend/` e inicializa el proyecto:
      `mkdir backend && cd backend && npm init -y`
- [ ] 4. Instala las dependencias:
      `npm install express mysql2 bcryptjs jsonwebtoken cors dotenv`
      y de desarrollo: `npm install --save-dev nodemon`
- [ ] 5. Crea **`backend/.env.example`** (variables de conexion a MySQL,
      secreto JWT, datos del usuario semilla) y copialo como
      **`backend/.env`**.
- [ ] 6. Crea **`backend/src/config/db.js`**: el pool de conexiones a MySQL.
- [ ] 7. Crea **`backend/src/middlewares/verificarToken.js`**: valida el
      token JWT en rutas protegidas.
- [ ] 8. Crea **`backend/src/controllers/auth.controller.js`**: la logica de
      `login` (comparar password con bcrypt, generar JWT) y `perfil`.
- [ ] 9. Crea **`backend/src/routes/auth.routes.js`**: conecta
      `POST /api/auth/login` y `GET /api/auth/perfil` con el controlador.
- [ ] 10. Crea **`backend/src/server.js`**: arma la app de Express, aplica
      `cors()` y `express.json()`, y monta las rutas.
- [ ] 11. Crea **`backend/seed.js`**: script que crea el usuario
      administrador con la contraseña ya encriptada.
- [ ] 12. Agrega en **`backend/package.json`** los scripts `start`, `dev`
      (nodemon) y `seed`.
- [ ] 13. Corre `npm run seed` y despues `npm run dev`; prueba
      `POST http://localhost:4000/api/auth/login` con curl o Postman.

Archivos que creas en esta clase (todos con el encabezado
`Pertenece a: Clase 02` en su primera linea):

```
database/inventario_react.sql
backend/.env.example
backend/.env
backend/seed.js
backend/src/config/db.js
backend/src/middlewares/verificarToken.js
backend/src/controllers/auth.controller.js
backend/src/routes/auth.routes.js
backend/src/server.js
```

## 1. Encender MySQL en XAMPP

Abre el **Panel de Control de XAMPP** y dale "Start" solo al modulo
**MySQL** (no necesitamos Apache ni PHP para este curso, porque el backend lo
hacemos con Node.js, no con PHP).

## 2. Crear la base de datos

Archivo: [`database/inventario_react.sql`](../../database/inventario_react.sql)

Este script:
1. Crea la base de datos `inventario_react` (`CREATE DATABASE IF NOT EXISTS`).
2. Crea la tabla `usuarios`, con columnas para `nombre`, `email`, `password`
   (el hash de bcrypt, no la contraseña real), `rol`, `estado` (activo/inactivo)
   y `creado_en`.

Para importarlo, dos opciones:

- **phpMyAdmin** (`http://localhost/phpmyadmin`): pestaña "Importar" ->
  selecciona el archivo `.sql` -> Ejecutar.
- **Linea de comandos**:
  ```bash
  "C:\xampp\mysql\bin\mysql.exe" -u root < database/inventario_react.sql
  ```

Fijate que el script **no inserta usuarios de ejemplo**: la contraseña debe
guardarse encriptada, y ese hash se genera con JavaScript (bcrypt), no con
SQL puro. Eso lo hacemos con el script `seed.js` (ver punto 5).

## 3. Estructura del backend

```
backend/
├── .env                    Variables de entorno (conexion a MySQL, secreto JWT)
├── seed.js                 Script para crear el usuario admin de prueba
└── src/
    ├── server.js            Arranca Express y conecta las rutas
    ├── config/db.js         Pool de conexiones a MySQL
    ├── middlewares/
    │   └── verificarToken.js  Protege rutas que requieren sesion
    ├── controllers/
    │   └── auth.controller.js  Logica de login (comparar password, generar token)
    └── routes/
        └── auth.routes.js    Define las URLs /api/auth/login y /api/auth/perfil
```

Revisa cada archivo: **todos estan comentados linea por linea** explicando
que hace cada parte.

## 4. Como se encripta la contraseña (bcrypt)

En [`backend/seed.js`](../../backend/seed.js):

```js
const passwordEncriptada = await bcrypt.hash(passwordPlano, 10);
```

`bcrypt.hash` toma el texto plano y genera un **hash irreversible** (no se
puede "desencriptar" para recuperar la contraseña original). El `10` es el
"costo" del algoritmo: cuantas mas vueltas de encriptado, mas seguro pero mas
lento.

Al iniciar sesion, en
[`backend/src/controllers/auth.controller.js`](../../backend/src/controllers/auth.controller.js),
usamos:

```js
const passwordCorrecta = await bcrypt.compare(password, usuario.password);
```

`bcrypt.compare` vuelve a aplicar el mismo algoritmo sobre la contraseña que
el usuario escribio en el login, y compara el resultado con el hash guardado
en la base de datos. Si coinciden, la contraseña es correcta.

## 5. Variables de entorno

Copia `backend/.env.example` como `backend/.env` (ya viene copiado en este
repositorio) y ajusta si tu MySQL no usa la configuracion por defecto de
XAMPP (usuario `root`, sin contraseña).

## 6. Poner en marcha el backend

```bash
cd backend
npm install                 # instala express, mysql2, bcryptjs, jsonwebtoken, cors, dotenv
npm run seed                 # crea el usuario administrador de prueba
npm run dev                  # levanta el servidor con nodemon (se reinicia solo al guardar)
```

Deberias ver en consola: `Servidor backend escuchando en http://localhost:4000`.

## 7. Probar los endpoints

Con el backend corriendo, prueba desde otra terminal (o con Postman/Thunder
Client):

```bash
curl -X POST http://localhost:4000/api/auth/login \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"admin@inventario.com\",\"password\":\"Admin123!\"}"
```

Deberia responder con un `token` y los datos del `usuario`. Si mandas una
contraseña incorrecta, responde `401` con un mensaje de error.

## Resumen de la clase

- La base de datos `inventario_react` vive en MySQL (XAMPP), con una sola
  tabla `usuarios`.
- El backend en Node/Express expone `/api/auth/login` para validar
  credenciales contra esa tabla.
- Las contraseñas nunca se guardan en texto plano: se encriptan con bcrypt.
- Un usuario con `estado = 0` no puede iniciar sesion aunque la contraseña
  sea correcta.

Siguiente clase: [Clase 03 - Login funcional](../clase-03-login-funcional/README.md)
