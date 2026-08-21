# Clase 07 - CRUD de productos

## Objetivo

Cerrar el ultimo modulo de gestion del dashboard: productos, relacionados
con una subcategoria, con precio formateado como moneda y una alerta visual
cuando el stock esta en cero.

## Paso a paso: que hacer y que archivos crear

- [ ] 1. Crea **`frontend/src/data/mockProductos.js`**: arreglo con
      `id`, `nombre`, `subcategoriaId`, `precio`, `stock`, `activo`.
- [ ] 2. Crea la carpeta `frontend/src/components/productos/` y dentro
      **`ProductoFormModal.jsx`**: formulario con `<select>` de
      subcategorias y campos numericos (`precio`, `stock`) convertidos con
      `Number()` en el `onChange`.
- [ ] 3. Crea **`frontend/src/pages/ProductosPage.jsx`**: tabla que muestra
      el nombre de la subcategoria (`.find()`), el precio formateado con
      `Intl.NumberFormat`, y el stock resaltado en rojo cuando es `0`.
- [ ] 4. Agrega "Productos" a `Sidebar.jsx` y a las rutas en `App.jsx` (si
      no lo hiciste ya en la Clase 04).
- [ ] 5. Prueba: crea un producto, ponle stock en `0` y confirma que se
      pinte en rojo; desactivalo y confirma el badge "Inactivo".

Archivos que creas en esta clase (todos con el encabezado
`Pertenece a: Clase 07` en su primera linea):

```
frontend/src/data/mockProductos.js
frontend/src/components/productos/ProductoFormModal.jsx
frontend/src/pages/ProductosPage.jsx
```

## 1. Archivos nuevos de esta clase

```
frontend/src/
├── data/
│   └── mockProductos.js
├── components/productos/
│   └── ProductoFormModal.jsx
└── pages/
    └── ProductosPage.jsx
```

## 2. `mockProductos.js` y la relacion con subcategorias

Igual que en la Clase 06, cada producto guarda el `id` de la subcategoria a
la que pertenece:

```js
{ id: 1, nombre: 'Laptop Lenovo IdeaPad 3', subcategoriaId: 1, precio: 2450000, stock: 12, activo: true },
```

Revisa
[`frontend/src/data/mockProductos.js`](../../frontend/src/data/mockProductos.js).

## 3. `ProductoFormModal.jsx`: campos numericos

A diferencia de los formularios anteriores, aqui varios campos deben
guardarse como **numero**, no como texto (`precio`, `stock`,
`subcategoriaId`), porque despues los vamos a formatear/comparar
numericamente. Revisa la funcion `manejarCambio` en
[`frontend/src/components/productos/ProductoFormModal.jsx`](../../frontend/src/components/productos/ProductoFormModal.jsx):

```js
const esCampoNumerico = ['precio', 'stock', 'subcategoriaId'].includes(name);
setFormulario((anterior) => ({ ...anterior, [name]: esCampoNumerico ? Number(value) : value }));
```

Si no hicieramos esta conversion, `formulario.precio` seria el string
`"2450000"` en vez del numero `2450000`, y por ejemplo una suma terminaria
concatenando texto en vez de sumar.

## 4. Formatear el precio como moneda

En
[`frontend/src/pages/ProductosPage.jsx`](../../frontend/src/pages/ProductosPage.jsx)
usamos la API nativa de JavaScript `Intl.NumberFormat` (no necesita ninguna
libreria externa):

```js
function formatearPrecio(valor) {
  return new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(valor);
}
```

Esto convierte `2450000` en `"$ 2.450.000"`, con el formato de moneda
colombiana.

## 5. Alerta visual de stock en cero

En la tabla, la columna de stock resalta en rojo cuando esta en cero:

```jsx
<span className={producto.stock === 0 ? 'text-danger fw-semibold' : ''}>{producto.stock}</span>
```

## 6. Probar el modulo completo

1. Ve a "Productos" y crea uno nuevo, seleccionando una subcategoria.
2. Edita el stock de un producto a `0` y verifica que se pinte en rojo.
3. Desactiva un producto y confirma que aparezca el badge "Inactivo".

## Resumen de la clase

- Los formularios deben convertir explicitamente a `Number()` los campos
  numericos que vienen de un `<input>` (siempre llegan como texto).
- `Intl.NumberFormat` formatea moneda sin depender de una libreria externa.
- Con los 3 modulos (usuarios, categorias/subcategorias, productos) ya
  tenemos el dashboard completo funcionando con datos simulados.

Siguiente clase: [Clase 08 - Integracion final](../clase-08-integracion-final/README.md)
