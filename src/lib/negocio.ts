export const NEGOCIO = {
  nombre: "ELECTRILUJOS CP S.A.S.",
  eslogan: "La variedad que buscas",
  descripcion:
    "En Electrilujos CP encuentras todo tipo de repuestos y accesorios de lujo para vehículos livianos, camperos y pesados, como bombillería, luces, exploradoras, alternadores, arranques, medidores, cables, entre otros.",
  whatsapp: "573113326109",
  whatsappVisible: "+57 311 3326109",
  direccion: "Calle 44A # 58-21, Medellín 050015, Antioquia, Colombia",
  mapsUrl: "https://maps.app.goo.gl/PVk1YrrBkC4RGc9d6",
  mapsEmbed:
    "https://www.google.com/maps?q=" + encodeURIComponent("Calle 44A # 58-21, Medellín, Antioquia, Colombia") + "&output=embed",
  atencion: "Atención 24 horas",
};

export const waLink = (texto?: string) =>
  `https://wa.me/${NEGOCIO.whatsapp}${texto ? `?text=${encodeURIComponent(texto)}` : ""}`;

const fmt = new Intl.NumberFormat("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 });
export const cop = (n: number) => fmt.format(n).replace(/ /g, " ");
