/**
 * Genera ./inventario.xlsx: plantilla lista para llenar productos poco a poco.
 *
 * Uso:  npm run plantilla:excel             (no sobrescribe si ya existe)
 *       npm run plantilla:excel -- --force  (la regenera: ¡borra lo que hayas llenado!)
 *
 * Hojas:
 *  - Inventario: encabezados que lee scripts/import-excel.ts + 2 filas de EJEMPLO
 *    (las referencias que empiezan por "EJEMPLO" se ignoran al importar).
 *  - Categorias_Validas: los 22 nombres exactos, usados como lista desplegable.
 */
import ExcelJS from "exceljs";
import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { CATEGORIAS } from "../src/data/categorias";

const archivo = resolve("inventario.xlsx");
const force = process.argv.includes("--force");
const FILAS_EDITABLES = 3000; // filas con validación preparada

const NAVY = "FF122056";
const NARANJA = "FFF58220";

async function main() {
  if (existsSync(archivo) && !force) {
    console.error(`✗ ${archivo} ya existe. No lo sobrescribo para no perder datos.`);
    console.error("  Si de verdad quieres regenerarlo: npm run plantilla:excel -- --force");
    process.exit(1);
  }

  const wb = new ExcelJS.Workbook();
  wb.creator = "Electrilujos CP";
  wb.created = new Date();

  const ultimaCat = CATEGORIAS.length + 1;

  // ── Hoja de inventario (primera hoja: es la que lee el importador) ────
  const inv = wb.addWorksheet("Inventario", { properties: { tabColor: { argb: NAVY } } });
  inv.columns = [
    { header: "Referencia", key: "referencia", width: 20 },
    { header: "Nombre", key: "nombre", width: 42 },
    { header: "Categoria", key: "categoria", width: 36 },
    { header: "Marca", key: "marca", width: 20 },
    { header: "Vehiculo", key: "vehiculo", width: 16 },
    { header: "Precio", key: "precio", width: 14 },
    { header: "Disponible", key: "disponible", width: 12 },
  ];
  estiloEncabezado(inv.getRow(1));
  inv.views = [{ state: "frozen", ySplit: 1 }];
  inv.autoFilter = { from: "A1", to: "G1" };

  const notas: Record<string, string> = {
    A1: "Obligatoria. Código del producto. Si subes una foto a public/productos/ con este mismo nombre (ej. WAI12-188.jpg), se asigna sola.",
    B1: "Obligatoria. Descripción que verá el cliente.",
    C1: "Obligatoria. Elige de la lista (hoja Categorias_Validas).",
    E1: "liviano, campero, pesado o el modelo del vehículo.",
    F1: "Precio en pesos, sin decimales. Vacío o 0 = 'Consultar'.",
    G1: "si / no. Vacío = disponible.",
  };
  for (const [celda, nota] of Object.entries(notas)) inv.getCell(celda).note = nota;

  // Filas de ejemplo: se ignoran al importar porque la referencia empieza por "EJEMPLO"
  const ejemplos = [
    ["EJEMPLO-H7-24V", "EJEMPLO · Bombillo H7 24V 70W (borra o reemplaza esta fila)", "Bombillería", "Narva Germany", "pesado", 19900, "si"],
    ["EJEMPLO-ALT-90A", "EJEMPLO · Alternador 12V 90A (borra o reemplaza esta fila)", "Alternadores y Arranques", "WAI", "liviano", 685000, "no"],
  ];
  ejemplos.forEach((e) => {
    const row = inv.addRow(e);
    row.font = { italic: true, color: { argb: "FF64748B" } };
    row.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FFFFF4E8" } };
  });

  // Formatos y listas desplegables en las filas editables
  for (let r = 2; r <= FILAS_EDITABLES + 1; r++) {
    inv.getCell(`A${r}`).numFmt = "@"; // referencia como texto (no perder ceros ni guiones)
    inv.getCell(`F${r}`).numFmt = '"$" #,##0';
    inv.getCell(`C${r}`).dataValidation = {
      type: "list",
      allowBlank: true,
      formulae: [`Categorias_Validas!$A$2:$A$${ultimaCat}`],
      showErrorMessage: true,
      errorStyle: "stop",
      errorTitle: "Categoría no válida",
      error: "Elige una categoría de la lista (hoja Categorias_Validas).",
    };
    inv.getCell(`E${r}`).dataValidation = {
      type: "list",
      allowBlank: true,
      formulae: ['"liviano,campero,pesado"'],
      showErrorMessage: true,
      errorStyle: "information", // permite escribir un modelo específico
      errorTitle: "Vehículo",
      error: "Sugerido: liviano, campero o pesado. Puedes dejar el modelo si lo prefieres.",
    };
    inv.getCell(`G${r}`).dataValidation = {
      type: "list",
      allowBlank: true,
      formulae: ['"si,no"'],
    };
  }

  // ── Hoja de categorías (referencia + origen de la lista desplegable) ──
  const cats = wb.addWorksheet("Categorias_Validas", { properties: { tabColor: { argb: NARANJA } } });
  cats.columns = [
    { header: "Categoria", key: "nombre", width: 40 },
    { header: "Marcas destacadas", key: "marcas", width: 45 },
  ];
  CATEGORIAS.forEach((c) => cats.addRow({ nombre: c.nombre, marcas: c.marcas.join(", ") }));
  estiloEncabezado(cats.getRow(1));
  cats.views = [{ state: "frozen", ySplit: 1 }];

  await wb.xlsx.writeFile(archivo);
  console.log(`✓ Plantilla creada: ${archivo}`);
  console.log(`  ${CATEGORIAS.length} categorías en la lista desplegable, ${FILAS_EDITABLES} filas preparadas.`);
}

function estiloEncabezado(row: ExcelJS.Row) {
  row.font = { bold: true, color: { argb: "FFFFFFFF" } };
  row.fill = { type: "pattern", pattern: "solid", fgColor: { argb: NAVY } };
  row.alignment = { vertical: "middle" };
  row.height = 22;
}

main().catch((e) => {
  console.error("✗ " + (e instanceof Error ? e.message : e));
  process.exit(1);
});
