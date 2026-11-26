import type { Metadata, Viewport } from "next";
import { Barlow, Barlow_Condensed } from "next/font/google";
import "./globals.css";
import { CestaProvider } from "@/components/Cesta";
import { NEGOCIO } from "@/lib/negocio";

const barlow = Barlow({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-barlow" });
const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-barlow-condensed",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Electrilujos CP | Repuestos eléctricos y accesorios en Medellín",
  description: NEGOCIO.descripcion,
  icons: { icon: "/LOGO.jpeg", apple: "/LOGO.jpeg" },
  openGraph: {
    title: "Electrilujos CP — La variedad que buscas",
    description: NEGOCIO.descripcion,
    images: ["/LOGO.jpeg"],
    locale: "es_CO",
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#122056" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-CO" className={`${barlow.variable} ${barlowCondensed.variable}`}>
      <body className="font-sans">
        <CestaProvider>{children}</CestaProvider>
      </body>
    </html>
  );
}
