// ============================================================
// db.js
// Pertenece a: Clase 02 - Base de datos y backend
// ------------------------------------------------------------
// Configura y exporta un "pool" de conexiones hacia MySQL.
// Un pool es un grupo de conexiones que se reutilizan en cada
// consulta en lugar de abrir y cerrar una conexion nueva cada vez
// (eso hace que la aplicacion responda mas rapido).
// ============================================================

// mysql2/promise nos permite usar async/await en las consultas
// en lugar de trabajar con callbacks.
const mysql = require('mysql2/promise');

// Cargamos las variables definidas en el archivo .env
// (DB_HOST, DB_USER, DB_PASSWORD, DB_NAME, etc).
require('dotenv').config();

// createPool crea el conjunto de conexiones reutilizables.
const pool = mysql.createPool({
  host: process.env.DB_HOST,        // servidor de MySQL (XAMPP = localhost)
  port: process.env.DB_PORT,        // puerto de MySQL (XAMPP = 3306)
  user: process.env.DB_USER,        // usuario de MySQL (XAMPP = root)
  password: process.env.DB_PASSWORD,// contraseña de MySQL (XAMPP = vacio)
  database: process.env.DB_NAME,    // nombre de la base de datos: inventario_react
  waitForConnections: true,         // si no hay conexiones libres, espera en vez de fallar
  connectionLimit: 10,              // maximo de conexiones simultaneas en el pool
  queueLimit: 0,                    // 0 = sin limite de solicitudes en espera
});

// Exportamos el pool para poder hacer pool.query(...) desde
// cualquier controlador (por ejemplo auth.controller.js).
module.exports = pool;
