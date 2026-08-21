// ============================================================
// useCrudSimulado.js
// Pertenece a: Clase 05 - CRUD de usuarios (reutilizado en Clase 06 y 07)
// ------------------------------------------------------------
// Hook personalizado y REUTILIZABLE que simula un CRUD completo
// (Crear, Leer, Actualizar y "eliminar" mediante desactivacion)
// usando solo JavaScript en el navegador, sin backend ni base de
// datos. Lo usan las 4 pantallas de gestion: Usuarios, Categorias,
// Subcategorias y Productos.
//
// Ademas de mantener el estado en memoria con useState, lo
// sincroniza con localStorage para que la informacion no se
// pierda si el usuario recarga la pagina (F5).
// ============================================================

// useState: estado local; useEffect: ejecutar codigo cuando algo cambia
import { useEffect, useState } from 'react';

// claveStorage: nombre unico bajo el cual se guarda esta lista en
//               localStorage (ej: "usuarios", "categorias").
// datosIniciales: arreglo con el que arranca la tabla la PRIMERA
//               vez que se usa (ver carpeta src/data).
function useCrudSimulado(claveStorage, datosIniciales) {
  // Estado con la lista de registros. El valor inicial se calcula
  // una sola vez: si ya hay datos guardados en localStorage los usa,
  // si no, arranca con "datosIniciales".
  const [lista, setLista] = useState(() => {
    const guardado = localStorage.getItem(claveStorage);
    return guardado ? JSON.parse(guardado) : datosIniciales;
  });

  // Cada vez que "lista" cambia, la volvemos a guardar en
  // localStorage para no perder los cambios.
  useEffect(() => {
    localStorage.setItem(claveStorage, JSON.stringify(lista));
  }, [lista, claveStorage]);

  // CREATE: agrega un registro nuevo calculando un id autoincremental
  // (el maximo id actual + 1, igual que haria un AUTO_INCREMENT en MySQL).
  function agregar(datosNuevoRegistro) {
    setLista((listaActual) => {
      const nuevoId = listaActual.length > 0 ? Math.max(...listaActual.map((r) => r.id)) + 1 : 1;
      const registroNuevo = { id: nuevoId, activo: true, ...datosNuevoRegistro };
      return [...listaActual, registroNuevo];
    });
  }

  // UPDATE: busca el registro por id y le mezcla los campos nuevos,
  // dejando el resto igual (spread ...registro conserva lo que no cambia).
  function actualizar(id, cambios) {
    setLista((listaActual) =>
      listaActual.map((registro) => (registro.id === id ? { ...registro, ...cambios } : registro))
    );
  }

  // "DELETE" logico: en vez de borrar el registro de la lista,
  // invertimos su campo "activo". Esto es justo lo que pide el
  // curso: poder DESACTIVAR en lugar de eliminar de forma definitiva.
  function alternarEstado(id) {
    setLista((listaActual) =>
      listaActual.map((registro) => (registro.id === id ? { ...registro, activo: !registro.activo } : registro))
    );
  }

  // Devolvemos todo lo que una pagina necesita: los datos y las 3 acciones
  return { lista, agregar, actualizar, alternarEstado };
}

// Exportamos el hook para reutilizarlo en UsuariosPage, CategoriasPage,
// SubcategoriasPage y ProductosPage.
export default useCrudSimulado;
