// ============================================================
// mockUsuarios.js
// Pertenece a: Clase 05 - CRUD de usuarios
// ------------------------------------------------------------
// Datos SIMULADOS (no vienen de MySQL) que se usan solo para la
// pantalla de "Gestion de usuarios" dentro del dashboard. Son el
// "estado inicial" con el que arranca la tabla la primera vez que
// se abre la app; despues, el hook useCrudSimulado (ver
// src/hooks/useCrudSimulado.js) los guarda en localStorage para
// que los cambios no se pierdan al recargar la pagina.
//
// OJO: esto es distinto del usuario que inicia sesion en /login,
// ese si viene de la base de datos MySQL "inventario_react".
// ============================================================

// Arreglo de objetos: cada objeto es una "fila" simulada de la tabla
const mockUsuarios = [
  { id: 1, nombre: 'Mauricio Larause', email: 'mauricio@inventario.com', rol: 'admin', activo: true },
  { id: 2, nombre: 'Ana Torres', email: 'ana.torres@inventario.com', rol: 'vendedor', activo: true },
  { id: 3, nombre: 'Carlos Ruiz', email: 'carlos.ruiz@inventario.com', rol: 'bodeguero', activo: false }, // ejemplo ya desactivado
];

// Exportamos el arreglo para usarlo como valor inicial en useCrudSimulado
export default mockUsuarios;
