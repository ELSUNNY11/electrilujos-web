import data from "@/data/productos.json";

export type Vehiculo = "liviano" | "campero" | "pesado" | string;

export type Producto = {
  id: string;
  referencia: string;
  referenciaLimpia: string;
  nombre: string;
  categoriaSlug: string;
  marca: string;
  vehiculo: Vehiculo;
  precioCOP: number;
  imagen: string;
  disponible: boolean;
};

export const PRODUCTOS = data as Producto[];

/** Quita guiones, espacios, puntos y barras; mayúsculas. "WAI 12-188" -> "WAI12188" */
export const limpiarReferencia = (s: string) => s.replace(/[\s\-_.\/]/g, "").toUpperCase();

/** Normaliza texto: minúsculas, sin tildes. */
export const normalizar = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");

type Indexado = { p: Producto; texto: string; ref: string };
const INDICE: Indexado[] = PRODUCTOS.map((p) => ({
  p,
  ref: p.referenciaLimpia || limpiarReferencia(p.referencia),
  texto: normalizar([p.nombre, p.marca, p.vehiculo, p.referencia, p.categoriaSlug.replace(/-/g, " ")].join(" ")),
}));

/** Búsqueda: cada palabra debe coincidir con el texto, o la consulta limpia con la referencia. */
export function buscar(q: string, categoriaSlug?: string | null): Producto[] {
  const base = categoriaSlug ? INDICE.filter((i) => i.p.categoriaSlug === categoriaSlug) : INDICE;
  const query = q.trim();
  if (!query) return base.map((i) => i.p);
  const qRef = limpiarReferencia(query);
  const palabras = normalizar(query).split(/\s+/).filter(Boolean);
  return base
    .filter((i) => (qRef.length >= 2 && i.ref.includes(qRef)) || palabras.every((w) => i.texto.includes(w)))
    .map((i) => i.p);
}

export const contarPorCategoria = (slug: string) => PRODUCTOS.filter((p) => p.categoriaSlug === slug).length;
