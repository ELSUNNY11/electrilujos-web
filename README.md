# Electrilujos CP S.A.S. — Sitio web y catálogo

Next.js 15 + Tailwind CSS 4. Catálogo de 22 categorías, buscador instantáneo y lista de cotización que se envía por WhatsApp.

## Usar en local

```bash
npm install
npm run dev        # http://localhost:3000
```

## Cargar el inventario desde Excel

`./inventario.xlsx` ya está creado (hoja **Inventario** + hoja **Categorias_Validas** con lista desplegable).
Si lo pierdes: `npm run plantilla:excel` (no sobrescribe uno existente; `-- --force` para regenerarlo).

1. Llena la hoja **Inventario**, una fila por producto:

   | Referencia | Nombre | Categoria | Marca | Vehiculo | Precio | Disponible |
   |---|---|---|---|---|---|---|

   - Obligatorias: `Referencia`, `Nombre`, `Categoria` (elígela de la lista desplegable).
   - `Vehiculo`: liviano / campero / pesado / modelo.
   - `Precio`: pesos sin decimales. Vacío o 0 = "Consultar".
   - `Disponible`: si/no. Vacío = disponible.
   - Las 2 filas que empiezan por `EJEMPLO` se ignoran; puedes borrarlas.
   - Opcional: columna `Imagen` con una ruta o URL.
2. **Fotos:** copia en `public/productos/` un archivo con el nombre de la referencia
   (`WAI12-188.jpg`, `.jpeg`, `.png` o `.webp`; da igual mayúsculas o guiones/espacios) y se asigna solo.
   Sin foto se usa el banner de la categoría.
3. Ejecuta `npm run import:excel` → regenera `src/data/productos.json` (avisa filas omitidas).
   Si el inventario está vacío, deja `[]` y la web muestra "cotiza por WhatsApp" en cada categoría.
4. Despliega de nuevo.

## Desplegar en Vercel

Importa la carpeta/repositorio en Vercel (framework detectado: Next.js). Opcional: variable `NEXT_PUBLIC_SITE_URL` con el dominio final para las vistas previas en redes sociales.

## Dónde editar

- Datos del negocio (WhatsApp, dirección, mapa): `src/lib/negocio.ts`
- Categorías, marcas y banners: `src/data/categorias.ts` + `public/categorias/`
- Productos: `src/data/productos.json` (o el importador)
