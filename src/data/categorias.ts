export type Categoria = {
  slug: string;
  nombre: string;
  imagen: string;
  marcas: string[];
  nota?: string;
};

const img = (file: string) => `/categorias/${file}.jpeg`;

export const CATEGORIAS: Categoria[] = [
  { slug: "accesorios-ktc", nombre: "Accesorios KTC", imagen: img("ACCESORIOS-KTC"), marcas: ["KTC"] },
  { slug: "alarmas-pitos", nombre: "Alarmas y Pitos", imagen: img("ALARMAS-PITOS"), marcas: ["Hella"] },
  {
    slug: "alternadores-arranques",
    nombre: "Alternadores y Arranques",
    imagen: img("ALTERNADORES-ARRANQUES"),
    marcas: ["WPS", "Gamma Electric USA", "WAI", "Molpower"],
  },
  { slug: "bendix-automaticos", nombre: "Bendix y Automáticos", imagen: img("BENDIX-AUTOMATICOS"), marcas: ["WAI"] },
  { slug: "bombilleria", nombre: "Bombillería", imagen: img("BOMBILLERIA"), marcas: ["KTC Group", "Narva Germany", "Hella"] },
  { slug: "bornes-terminales", nombre: "Bornes y Terminales", imagen: img("BORNES-TERMINALES"), marcas: [] },
  {
    slug: "cable-vehicular",
    nombre: "Cable Vehicular",
    imagen: img("CABLE-VEHICULAR"),
    marcas: ["Centelsa"],
    nota: "Cable Centelsa en todos los calibres",
  },
  { slug: "conectores", nombre: "Conectores", imagen: img("CONECTORES"), marcas: [], nota: "Más de 400 referencias diferentes" },
  {
    slug: "conectores-tubulares",
    nombre: "Conectores Tubulares",
    imagen: img("CONECTORES-TUBULARES"),
    marcas: [],
    nota: "Con cable o sin cable",
  },
  {
    slug: "coraza-termoencogible",
    nombre: "Coraza y Termoencogible",
    imagen: img("CORAZA-TERMOENCOGIBLE"),
    marcas: [],
    nota: "Diferentes diámetros",
  },
  { slug: "fusibles", nombre: "Fusibles", imagen: img("FUSIBLES"), marcas: [] },
  { slug: "licuadoras", nombre: "Licuadoras", imagen: img("LICUADORAS"), marcas: [] },
  { slug: "limpiabrisas", nombre: "Accesorios para Limpiabrisas", imagen: img("LIMPIABRISAS"), marcas: [] },
  {
    slug: "luces-lamparas-exploradoras",
    nombre: "Luces, Lámparas y Exploradoras",
    imagen: img("LUCES-LAMPARAS-EXPLORADORAS"),
    marcas: [],
  },
  { slug: "master-bateria", nombre: "Máster de Batería", imagen: img("MASTER-BATERIA"), marcas: ["Pollak by SMP", "Hella"] },
  {
    slug: "medidores-aceite-gasolina",
    nombre: "Medidores Aceite y Gasolina",
    imagen: img("MEDIDORES-ACEITE-GASOLINA"),
    marcas: ["Veethree"],
  },
  {
    slug: "medidores-velocidad",
    nombre: "Medidores de Velocidad",
    imagen: img("MEDIDORES-VELOCIDAD"),
    marcas: ["Veethree Instruments & Gauges"],
  },
  { slug: "partes-trailer", nombre: "Partes de Trailer", imagen: img("PARTES-TRAILER"), marcas: [] },
  { slug: "piezas-motor-arranque", nombre: "Piezas de Motor de Arranque", imagen: img("PIEZAS-MOTOR-ARRANQUE"), marcas: [] },
  { slug: "portafusible", nombre: "Porta Fusible", imagen: img("PORTAFUSIBLE"), marcas: [] },
  {
    slug: "tacometros-marcadores-horometros",
    nombre: "Tacómetros, Marcadores y Horómetros",
    imagen: img("TACOMETROS-MARCADORES-HOROMETROS"),
    marcas: ["Veethree"],
  },
  { slug: "terminales", nombre: "Terminales", imagen: img("TERMINALES"), marcas: [] },
];

export const categoriaPorSlug = (slug: string) => CATEGORIAS.find((c) => c.slug === slug);
