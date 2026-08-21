-- ============================================================
-- Base de datos: inventario_react
-- Pertenece a: Clase 02 - Base de datos y backend
-- Motor: MySQL (pensado para usarse con XAMPP / phpMyAdmin)
-- ------------------------------------------------------------
-- Este script SOLO crea la base de datos y la tabla "usuarios".
-- NO inserta usuarios de ejemplo aqui, porque la contraseña debe
-- guardarse encriptada (bcrypt) y ese hash se genera con JavaScript,
-- no con SQL puro. Para crear el primer usuario de prueba, despues
-- de ejecutar este script corre en la carpeta backend:
--
--      npm run seed
--
-- Ese comando (backend/seed.js) inserta un usuario administrador
-- con la contraseña ya encriptada.
-- ============================================================

-- 1) Crear la base de datos si no existe, con codificacion UTF-8
CREATE DATABASE IF NOT EXISTS inventario_react
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_general_ci;

-- 2) Seleccionar la base de datos para que las siguientes
--    instrucciones se ejecuten dentro de ella
USE inventario_react;

-- 3) Tabla "usuarios"
--    Es la unica tabla real que usa el curso: sirve exclusivamente
--    para el LOGIN. Las demas gestiones (categorias, subcategorias,
--    productos y el CRUD visual de usuarios dentro del dashboard)
--    trabajan con datos simulados en JavaScript (ver carpeta frontend).
CREATE TABLE IF NOT EXISTS usuarios (
  -- Identificador unico autoincremental de cada usuario
  id INT AUTO_INCREMENT PRIMARY KEY,

  -- Nombre completo del usuario, se muestra en el dashboard
  nombre VARCHAR(100) NOT NULL,

  -- Correo electronico, se usa para iniciar sesion. Debe ser unico
  -- para que no existan dos cuentas con el mismo correo.
  email VARCHAR(150) NOT NULL UNIQUE,

  -- Contraseña ENCRIPTADA con bcrypt (nunca se guarda en texto plano).
  -- El hash de bcrypt ocupa 60 caracteres, por eso se deja espacio de sobra.
  password VARCHAR(255) NOT NULL,

  -- Rol del usuario dentro del sistema (por ahora solo usamos "admin",
  -- pero queda listo por si el curso crece a mas roles).
  rol VARCHAR(50) NOT NULL DEFAULT 'admin',

  -- Estado de la cuenta: 1 = activo (puede iniciar sesion),
  -- 0 = inactivo/desactivado (el login debe rechazarlo).
  estado TINYINT(1) NOT NULL DEFAULT 1,

  -- Fecha de creacion del registro, se llena sola al insertar
  creado_en TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);
