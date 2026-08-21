# Ejercicios - Clase 07

1. **Filtro por categoria y subcategoria.**
   Agrega dos `<select>` arriba de la tabla de `ProductosPage.jsx`: uno de
   categoria y otro de subcategoria (que se filtre segun la categoria
   elegida), para mostrar solo los productos que correspondan.

2. **Alerta de stock bajo.**
   Ademas del caso de stock en cero, pinta en amarillo (`text-warning`) los
   productos con stock menor a 5 pero mayor a 0.

3. **Valor total del inventario.**
   Arriba de la tabla, muestra una tarjeta con la suma de `precio * stock`
   de todos los productos activos, formateada con `Intl.NumberFormat`.

4. **Ordenar por columna.**
   Agrega la posibilidad de hacer clic en el encabezado "Precio" o "Stock"
   para ordenar la tabla ascendente/descendente (pista: `useState` para
   guardar la columna y direccion de orden, `.sort()` sobre una copia del
   arreglo).

5. **Reto (opcional):** Exporta la lista de productos activos a un archivo
   CSV descargable usando solo JavaScript del navegador (sin librerias),
   generando el archivo con un `Blob` y un link temporal.
