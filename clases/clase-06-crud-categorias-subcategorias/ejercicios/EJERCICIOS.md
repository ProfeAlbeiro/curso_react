# Ejercicios - Clase 06

1. **Impedir desactivar una categoria con subcategorias activas.**
   En `CategoriasPage.jsx`, antes de permitir desactivar una categoria,
   revisa si existe alguna subcategoria activa con ese `categoriaId`. Si
   existe, muestra una alerta explicando que primero debe desactivar las
   subcategorias.

2. **Contador de subcategorias por categoria.**
   En la tabla de `CategoriasPage.jsx`, agrega una columna que muestre
   cuantas subcategorias tiene cada categoria (`subcategorias.filter(...)`).
   Vas a necesitar leer tambien el hook de subcategorias dentro de
   `CategoriasPage.jsx`.

3. **Filtrar subcategorias por categoria.**
   Agrega un `<select>` arriba de la tabla en `SubcategoriasPage.jsx` que
   permita filtrar la tabla mostrando solo las subcategorias de una
   categoria elegida.

4. **Evitar nombres duplicados dentro de la misma categoria.**
   Al crear o editar una subcategoria, valida que no exista otra
   subcategoria con el mismo nombre **dentro de la misma categoria** (si
   pueden repetirse en categorias distintas).

5. **Investiga:** en una base de datos real, ¿que hace la opcion
   `ON DELETE CASCADE` en una llave foranea? ¿Como se relaciona esa idea con
   el ejercicio 1 de esta lista?
