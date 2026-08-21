# Clase 05 - CRUD de usuarios (datos simulados) + activar/desactivar

## Objetivo

Construir la primera pantalla de gestion del dashboard: listar, crear,
editar y **desactivar** usuarios, usando datos simulados en JavaScript (sin
backend). Ademas creamos un hook reutilizable que van a usar tambien las
clases 06 y 07.

> Recuerda: esta pantalla de "Usuarios" (dentro del dashboard) es distinta
> del usuario que inicia sesion en `/login`. Aqui no se toca la base de
> datos MySQL para nada.

## Paso a paso: que hacer y que archivos crear

- [ ] 1. Crea la carpeta `frontend/src/data/` y dentro
      **`mockUsuarios.js`**: un arreglo con usuarios de ejemplo
      (`id`, `nombre`, `email`, `rol`, `activo`).
- [ ] 2. Crea la carpeta `frontend/src/hooks/` y dentro
      **`useCrudSimulado.js`**: hook generico con `lista`, `agregar`,
      `actualizar` y `alternarEstado`, sincronizado con `localStorage`.
- [ ] 3. Crea **`frontend/src/components/common/EstadoBadge.jsx`**: badge
      verde/gris segun la prop `activo`.
- [ ] 4. Crea **`frontend/src/components/common/ConfirmModal.jsx`**: modal
      generico de confirmacion (props `mostrar`, `titulo`, `mensaje`,
      `onConfirmar`, `onCancelar`).
- [ ] 5. Crea la carpeta `frontend/src/components/usuarios/` y dentro
      **`UsuarioFormModal.jsx`**: formulario controlado de crear/editar.
- [ ] 6. Crea **`frontend/src/pages/UsuariosPage.jsx`**: tabla con Bootstrap,
      botones de editar/activar-desactivar, y conecta el hook + los dos
      modales.
- [ ] 7. Prueba: crea, edita y desactiva un usuario; recarga la pagina (F5)
      y confirma que los cambios sigan ahi.

Archivos que creas en esta clase (todos con el encabezado
`Pertenece a: Clase 05` en su primera linea):

```
frontend/src/data/mockUsuarios.js
frontend/src/hooks/useCrudSimulado.js
frontend/src/components/common/EstadoBadge.jsx
frontend/src/components/common/ConfirmModal.jsx
frontend/src/components/usuarios/UsuarioFormModal.jsx
frontend/src/pages/UsuariosPage.jsx
```

## 1. Archivos nuevos de esta clase

```
frontend/src/
├── data/
│   └── mockUsuarios.js             Datos iniciales simulados
├── hooks/
│   └── useCrudSimulado.js           Hook generico de CRUD (se reutiliza en 06 y 07)
├── components/common/
│   ├── EstadoBadge.jsx               Etiqueta verde/gris "Activo"/"Inactivo"
│   └── ConfirmModal.jsx              Modal de confirmacion generico
├── components/usuarios/
│   └── UsuarioFormModal.jsx          Formulario de crear/editar usuario
└── pages/
    └── UsuariosPage.jsx               Tabla + logica de la pantalla
```

## 2. `useCrudSimulado.js`: el corazon de las 4 pantallas de gestion

Este hook, en
[`frontend/src/hooks/useCrudSimulado.js`](../../frontend/src/hooks/useCrudSimulado.js),
es la pieza mas importante de esta clase porque **se reutiliza tal cual** en
Categorias, Subcategorias y Productos. Recibe dos parametros:

- `claveStorage`: el nombre bajo el cual se guarda la lista en `localStorage`
  (ej: `"usuarios"`).
- `datosIniciales`: el arreglo con el que arranca la tabla la primera vez.

Y devuelve:

- `lista`: el arreglo actual de registros.
- `agregar(datos)`: crea un registro nuevo, calculando un `id` autoincremental
  (`Math.max(...ids) + 1`, simulando lo que haria `AUTO_INCREMENT` en MySQL).
- `actualizar(id, cambios)`: mezcla los campos nuevos sobre el registro
  existente (`{ ...registro, ...cambios }`), sin tocar los demas.
- `alternarEstado(id)`: en vez de borrar el registro, invierte su campo
  `activo`. Esto es justo la "eliminacion logica" que pide el curso
  (desactivar en vez de eliminar).

Un `useEffect` guarda automaticamente la lista en `localStorage` cada vez
que cambia, para que los datos sobrevivan a un refresh de pagina (F5).

## 3. `UsuarioFormModal.jsx`: formulario controlado dentro de un modal

Revisa
[`frontend/src/components/usuarios/UsuarioFormModal.jsx`](../../frontend/src/components/usuarios/UsuarioFormModal.jsx).
Es un componente **controlado**: no decide por si mismo cuando mostrarse
(eso lo maneja `UsuariosPage` con la prop `mostrar`), y no guarda los datos
por su cuenta (llama a `onGuardar(formulario)` y deja que el padre decida si
es un `agregar` o un `actualizar`).

El modal de Bootstrap se muestra "a mano" (`style={{ display: 'block' }}`)
en vez de usar el JavaScript de Bootstrap (`data-bs-toggle`), para que React
tenga control total de cuando aparece y desaparece.

## 4. `UsuariosPage.jsx`: uniendo todo

Revisa
[`frontend/src/pages/UsuariosPage.jsx`](../../frontend/src/pages/UsuariosPage.jsx).
Flujo de "desactivar":

1. El usuario le da clic al icono de "desactivar" en una fila -> se guarda
   `idConfirmar` con el id de esa fila.
2. Eso hace aparecer el `ConfirmModal` con un mensaje armado dinamicamente
   (`¿Seguro que quieres desactivar a "Ana Torres"?`).
3. Si confirma, se llama a `alternarEstado(idConfirmar)` del hook.
4. Si cancela, simplemente se limpia `idConfirmar` (`null`) y el modal se
   oculta.

## 5. Probar la pantalla

1. Entra al dashboard y ve a "Usuarios" en el sidebar.
2. Crea un usuario nuevo, editalo, y desactivalo.
3. Recarga la pagina (F5): los cambios deben seguir ahi (gracias a
   `localStorage`).

## Resumen de la clase

- `useCrudSimulado` es un hook generico que simula un CRUD completo sin
  backend, reutilizable para cualquier tipo de dato.
- "Desactivar" es una eliminacion logica: cambia un campo `activo`, no borra
  el registro.
- Los formularios en modales son componentes controlados: el padre decide
  cuando se muestran y que hacer con los datos.

Siguiente clase: [Clase 06 - CRUD de categorias y subcategorias](../clase-06-crud-categorias-subcategorias/README.md)
