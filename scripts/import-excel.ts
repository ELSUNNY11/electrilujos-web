/**
 * Importa ./inventario.xlsx y regenera src/data/productos.json
 *
 * Uso:  npm run import:excel            (lee ./inventario.xlsx)
 *       npm run import:excel -- otro.xlsx
 *
 * Columnas esperadas en la primera hoja (fila 1 = encabezados, no importa mayúsculas/tildes):
 *   referencia | nombre | categoria | marca | vehiculo | precio | imagen | disponible
 * - "categoria" acepta el slug (bombilleria) o el nombre (Bombillería).
 * - Foto: 1) columna "imagen" si existe y tiene valor; 2) archivo en public/productos/
 *   llamado {REFERENCIA}.jpg|.jpeg|.png|.webp (sin distinguir mayúsculas; también vale la
 *   referencia sin guiones ni espacios); 3) el banner de la categoría.
 * - "disponible" acepta si/no, 1/0, true/false, x. Vacío = disponible.
 * - Filas cuya referencia empieza por "EJEMPLO" se ignoran (vienen en la plantilla).
 * - Si no hay filas de productos, se escribe [] sin error.
 */
import ExcelJS from "exceljs";
import { writeFileSync, existsSync, readdirSync } from "node:fs";
import { resolve, extname, basename } from "node:path";
import { CATEGORIAS } from "../src/data/categorias";

const archivo = resolve(process.argv[2] ?? "inventario.xlsx");
const salida = resolve("src/data/productos.json");

const norm = (s: unknown) =>
  String(s ?? "")
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");
const limpiarReferencia = (s: string) => s.replace(/[\s\-_.\/]/g, "").toUpperCase();

/** Índice de fotos en public/productos: clave en MAYÚSCULAS (nombre exacto y nombre limpio) → ruta pública */
function indiceFotos(): Map<string, string> {
  const dir = resolve("public/productos");
  const mapa = new Map<string, string>();
  if (!existsSync(dir)) return mapa;
  const prioridad = [".webp", ".jpg", ".jpeg", ".png"];
  const archivos = readdirSync(dir)
    .filter((f) => prioridad.includes(extname(f).toLowerCase()))
    .sort((a, b) => prioridad.indexOf(extname(a).toLowerCase()) - prioridad.indexOf(extname(b).toLowerCase()));
  for (const f of archivos) {
    const base = basename(f, extname(f));
    const ruta = `/productos/${encodeURIComponent(f)}`;
    for (const k of [base.toUpperCase(), limpiarReferencia(base)]) if (k && !mapa.has(k)) mapa.set(k, ruta);
  }
  return mapa;
}

const ALIAS: Record<string, string[]> = {
  referencia: ["referencia", "ref", "codigo", "código", "sku"],
  nombre: ["nombre", "descripcion", "descripción", "producto"],
  categoria: ["categoria", "categoría", "linea", "línea"],
  marca: ["marca"],
  vehiculo: ["vehiculo", "vehículo", "aplicacion", "aplicación", "tipo vehiculo"],
  precio: ["precio", "preciocop", "precio cop", "valor", "pvp"],
  imagen: ["imagen", "foto", "url imagen"],
  disponible: ["disponible", "stock", "existencia", "activo"],
};

function valorCelda(v: ExcelJS.CellValue): string {
  if (v == null) return "";
  if (typeof v === "object") {
    if ("result" in v) return String(v.result ?? "");
    if ("text" in v) return String(v.text);
    if ("richText" in v) return v.richText.map((r) => r.text).join("");
  }
  return String(v);
}

function resolverCategoria(raw: string): string | null {
  const n = norm(raw);
  if (!n) return null;
  const c = CATEGORIAS.find((c) => c.slug === n || norm(c.nombre) === n) ?? CATEGORIAS.find((c) => norm(c.nombre).includes(n));
  return c?.slug ?? null;
}

function parsePrecio(raw: string): number {
  const solo = raw.replace(/[^\d,.-]/g, "");
  // Formato colombiano: 1.250.000 o 1.250.000,50
  const n = Number(solo.replace(/\./g, "").replace(",", "."));
  return Number.isFinite(n) ? Math.round(n) : 0;
}

function parseDisponible(raw: string): boolean {
  const n = norm(raw);
  if (!n) return true;
  if (["no", "0", "false", "agotado", "n"].includes(n)) return false;
  const num = Number(n);
  return Number.isNaN(num) ? true : num > 0;
}

async function main() {
  if (!existsSync(archivo)) {
    console.error(`✗ No se encontró ${archivo}. Coloca tu inventario como ./inventario.xlsx`);
    process.exit(1);
  }
  const wb = new ExcelJS.Workbook();
  await wb.xlsx.readFile(archivo);
  const hoja = wb.getWorksheet("Inventario") ?? wb.worksheets[0];
  const fotos = indiceFotos();
  const escribir = (lista: unknown[]) => writeFileSync(salida, JSON.stringify(lista, null, 2) + "\n", "utf8");

  if (!hoja || hoja.actualRowCount <= 1) {
    escribir([]);
    console.log("✓ El inventario aún no tiene productos: src/data/productos.json = []");
    return;
  }

  const cols: Record<string, number> = {};
  hoja.getRow(1).eachCell((cell, col) => {
    const h = norm(valorCelda(cell.value));
    for (const [campo, alias] of Object.entries(ALIAS)) if (alias.map(norm).includes(h)) cols[campo] ??= col;
  });
  for (const req of ["referencia", "nombre", "categoria"]) {
    if (!cols[req]) throw new Error(`Falta la columna obligatoria "${req}" en la fila 1.`);
  }

  const productos: unknown[] = [];
  const vistos = new Set<string>();
  const avisos: string[] = [];

  hoja.eachRow((row, i) => {
    if (i === 1) return;
    const get = (campo: string) => (cols[campo] ? valorCelda(row.getCell(cols[campo]).value).trim() : "");
    const referencia = get("referencia");
    const nombre = get("nombre");
    if (!referencia && !nombre) return;
    if (/^ejemplo/i.test(referencia)) return;
    const categoriaSlug = resolverCategoria(get("categoria"));
    if (!categoriaSlug) {
      avisos.push(`Fila ${i}: categoría desconocida "${get("categoria")}" — omitida`);
      return;
    }
    const referenciaLimpia = limpiarReferencia(referencia);
    if (vistos.has(referenciaLimpia)) {
      avisos.push(`Fila ${i}: referencia duplicada ${referencia} — omitida`);
      return;
    }
    vistos.add(referenciaLimpia);
    const cat = CATEGORIAS.find((c) => c.slug === categoriaSlug)!;
    productos.push({
      id: `p-${String(productos.length + 1).padStart(4, "0")}`,
      referencia,
      referenciaLimpia,
      nombre,
      categoriaSlug,
      marca: get("marca"),
      vehiculo: norm(get("vehiculo")) || "liviano",
      precioCOP: (() => {
        const v = cols.precio ? row.getCell(cols.precio).value : null;
        const r = v && typeof v === "object" && "result" in v ? v.result : v;
        return typeof r === "number" ? Math.round(r) : parsePrecio(get("precio"));
      })(),
      imagen: get("imagen") || fotos.get(referencia.toUpperCase()) || fotos.get(referenciaLimpia) || cat.imagen,
      disponible: parseDisponible(get("disponible")),
    });
  });

  escribir(productos);
  avisos.slice(0, 50).forEach((a) => console.warn("⚠ " + a));
  if (avisos.length > 50) console.warn(`⚠ …y ${avisos.length - 50} avisos más`);
  console.log(`✓ ${productos.length} productos escritos en src/data/productos.json`);
}

main().catch((e) => {
  console.error("✗ " + (e instanceof Error ? e.message : e));
  process.exit(1);
});
