export const NEGOCIO = {
  nombre: "ELECTRILUJOS CP S.A.S.",
  eslogan: "La variedad que buscas",
  descripcion:
    "En Electrilujos CP encuentras todo tipo de repuestos y accesorios de lujo para vehículos livianos, camperos y pesados, como bombillería, luces, exploradoras, alternadores, arranques, medidores, cables, entre otros.",
  whatsapp: "573113326109",
  whatsappVisible: "+57 311 3326109",
  direccion: "Calle 44A # 58-21, Medellín 050015, Antioquia, Colombia",
  /** Enlace oficial de la ficha del local en Google Maps */
  mapsUrl: "https://maps.app.goo.gl/dzHTJkukiif6hn1b9",
  /** Pin exacto de la ficha "Electrilujos CP" (resuelto desde mapsUrl) */
  geo: { lat: 6.2477548, lng: -75.5766726 },
  /**
   * Mapa embebido de la ficha del local (place id 0x8e442981ad7bc1b1:0xa3c71506416cceab),
   * centrado en su pin, no una búsqueda genérica de la calle.
   */
  mapsEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d600!2d-75.5766726!3d6.2477548!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1" +
    "!3m3!1m2!1s0x8e442981ad7bc1b1%3A0xa3c71506416cceab!2sElectrilujos%20CP!5e0!3m2!1ses!2sco!4v1764100000000!5m2!1ses!2sco",
  atencion: "Atención 24 horas",
};

export const waLink = (texto?: string) =>
  `https://wa.me/${NEGOCIO.whatsapp}${texto ? `?text=${encodeURIComponent(texto)}` : ""}`;

const fmt = new Intl.NumberFormat("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 });
export const cop = (n: number) => fmt.format(n).replace(/ /g, " ");
