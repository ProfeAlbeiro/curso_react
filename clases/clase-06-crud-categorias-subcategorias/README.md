# Clase 06 - CRUD de categorias y subcategorias (con relacion entre ellas)

## Objetivo

Reutilizar el hook `useCrudSimulado` (Clase 05) para dos modulos nuevos, y
aprender a **simular una relacion entre tablas** en el frontend: cada
subcategoria pertenece a una categoria.

## Paso a paso: que hacer y que archivos crear

- [ ] 1. Crea **`frontend/src/data/mockCategorias.js`**: arreglo con
      `id`, `nombre`, `descripcion`, `activo`.
- [ ] 2. Crea **`frontend/src/data/mockSubcategorias.js`**: arreglo con
      `id`, `nombre`, `categoriaId` (apunta a una categoria), `activo`.
- [ ] 3. Crea la carpeta `frontend/src/components/categorias/` y dentro
      **`CategoriaFormModal.jsx`** (mismo patron que `UsuarioFormModal.jsx`
      de la Clase 05, pero con los campos de categoria).
- [ ] 4. Crea la carpeta `frontend/src/components/subcategorias/` y dentro
      **`SubcategoriaFormModal.jsx`**: igual, pero con un `<select>` de
      categorias recibido por props.
- [ ] 5. Crea **`frontend/src/pages/CategoriasPage.jsx`**: reutiliza
      `useCrudSimulado('categorias', mockCategorias)`.
- [ ] 6. Crea **`frontend/src/pages/SubcategoriasPage.jsx`**: usa
      `useCrudSimulado` DOS veces (una para `categorias`, otra para
      `subcategorias`) y una funcion `nombreCategoria(categoriaId)` que
      simula un `JOIN` con `.find()`.
- [ ] 7. Agrega ambas paginas a `Sidebar.jsx` y a las rutas en `App.jsx`
      (si no las agregaste ya en la Clase 04).
- [ ] 8. Prueba el flujo relacional: crea una categoria, crea una
      subcategoria bajo esa categoria, desactiva la categoria y confirma
      que la opcion aparezca deshabilitada en el formulario de
      subcategorias.

Archivos que creas en esta clase (todos con el encabezado
`Pertenece a: Clase 06` en su primera linea):

```
frontend/src/data/mockCategorias.js
frontend/src/data/mockSubcategorias.js
frontend/src/components/categorias/CategoriaFormModal.jsx
frontend/src/components/subcategorias/SubcategoriaFormModal.jsx
frontend/src/pages/CategoriasPage.jsx
frontend/src/pages/SubcategoriasPage.jsx
```

## 1. Archivos nuevos de esta clase

```
frontend/src/
├── data/
│   ├── mockCategorias.js
│   └── mockSubcategorias.js
├── components/categorias/
│   └── CategoriaFormModal.jsx
├── components/subcategorias/
│   └── SubcategoriaFormModal.jsx
└── pages/
    ├── CategoriasPage.jsx
    └── SubcategoriasPage.jsx
```

## 2. Como se simula la relacion categoria -> subcategoria

Mira [`frontend/src/data/mockSubcategorias.js`](../../frontend/src/data/mockSubcategorias.js):

```js
{ id: 1, nombre: 'Laptops', categoriaId: 1, activo: true },
```

El campo `categoriaId` guarda el `id` de una categoria de
[`mockCategorias.js`](../../frontend/src/data/mockCategorias.js). Es
exactamente lo que en una base de datos relacional seria una **llave
foranea** (`FOREIGN KEY`), pero simulada a mano en el frontend.

## 3. `SubcategoriaFormModal.jsx`: un `<select>` alimentado por props

Revisa
[`frontend/src/components/subcategorias/SubcategoriaFormModal.jsx`](../../frontend/src/components/subcategorias/SubcategoriaFormModal.jsx).
En vez de tener su propia copia de las categorias, este modal **recibe la
lista por props** (`categorias`) desde `SubcategoriasPage.jsx`, y genera las
opciones del `<select>` con `.map()`:

```jsx
{categorias.map((categoria) => (
  <option key={categoria.id} value={categoria.id} disabled={!categoria.activo}>
    {categoria.nombre} {!categoria.activo ? '(inactiva)' : ''}
  </option>
))}
```

Las categorias **inactivas** se muestran pero deshabilitadas (`disabled`):
no tiene sentido dejar crear una subcategoria nueva bajo una categoria que
ya fue desactivada, pero si dejamos ver que existia.

## 4. `SubcategoriasPage.jsx`: leyendo DOS hooks a la vez

Revisa
[`frontend/src/pages/SubcategoriasPage.jsx`](../../frontend/src/pages/SubcategoriasPage.jsx).
Usa `useCrudSimulado` DOS veces:

```js
const { lista: categorias } = useCrudSimulado('categorias', mockCategorias);
const { lista: subcategorias, agregar, actualizar, alternarEstado } =
  useCrudSimulado('subcategorias', mockSubcategorias);
```

Fijate que usa la clave `'categorias'`, **la misma** que usa
`CategoriasPage.jsx`. Eso significa que ambas pantallas leen y escriben
sobre el mismo dato guardado en `localStorage`: si desactivas una categoria
desde "Categorias", el cambio se refleja al instante en el `<select>` de
"Subcategorias" la proxima vez que se abra ese modulo.

La funcion `nombreCategoria(categoriaId)` hace un `.find()` sobre la lista de
categorias para mostrar el nombre en la tabla, simulando lo que en SQL seria
un `JOIN`.

## 5. Probar el flujo relacional

1. Ve a "Categorias", crea una categoria nueva ("Deportes", por ejemplo).
2. Ve a "Subcategorias", crea una subcategoria y selecciona "Deportes" en el
   `<select>`.
3. Vuelve a "Categorias" y desactiva "Deportes".
4. Entra de nuevo a "Subcategorias": la opcion "Deportes" en el formulario
   ahora deberia verse deshabilitada con la etiqueta "(inactiva)".

## Resumen de la clase

- `categoriaId` simula una llave foranea entre dos arreglos de JavaScript.
- Un mismo hook (`useCrudSimulado`) puede usarse varias veces en la misma
  pantalla para combinar datos de distintos modulos.
- `.find()` sobre un arreglo simula un `JOIN` simple entre dos "tablas".

Siguiente clase: [Clase 07 - CRUD de productos](../clase-07-crud-productos/README.md)
