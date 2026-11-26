import Encabezado from "@/components/Encabezado";
import Portada from "@/components/Portada";
import Catalogo from "@/components/Catalogo";
import CestaUI from "@/components/CestaUI";
import { Nosotros, Pie, Ubicacion } from "@/components/Secciones";
import { NEGOCIO } from "@/lib/negocio";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "AutoPartsStore",
  name: NEGOCIO.nombre,
  slogan: NEGOCIO.eslogan,
  description: NEGOCIO.descripcion,
  telephone: "+57 311 3326109",
  image: "/LOGO.jpeg",
  openingHours: "Mo-Su 00:00-23:59",
  hasMap: NEGOCIO.mapsUrl,
  geo: { "@type": "GeoCoordinates", latitude: NEGOCIO.geo.lat, longitude: NEGOCIO.geo.lng },
  address: {
    "@type": "PostalAddress",
    streetAddress: "Calle 44A # 58-21",
    addressLocality: "Medellín",
    postalCode: "050015",
    addressRegion: "Antioquia",
    addressCountry: "CO",
  },
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Encabezado />
      <main>
        <Portada />
        <Catalogo />
        <Nosotros />
        <Ubicacion />
      </main>
      <Pie />
      <CestaUI />
    </>
  );
}
