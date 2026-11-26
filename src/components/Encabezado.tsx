import Image from "next/image";
import { NEGOCIO, waLink } from "@/lib/negocio";
import { IconWhatsApp } from "./Iconos";

export default function Encabezado() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-navy/95 text-white backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4">
        <a href="#inicio" className="flex items-center gap-3" aria-label="Electrilujos CP, inicio">
          <Image src="/LOGO.jpeg" alt="" width={44} height={44} className="rounded-full ring-2 ring-white/20" priority />
          <span className="font-display text-xl leading-none font-extrabold tracking-wide uppercase">
            Electrilujos <span className="text-naranja">CP</span>
          </span>
        </a>
        <nav className="ml-auto hidden items-center gap-6 text-sm font-semibold md:flex">
          <a href="#catalogo" className="hover:text-cian">Catálogo</a>
          <a href="#nosotros" className="hover:text-cian">Nosotros</a>
          <a href="#ubicacion" className="hover:text-cian">Ubicación</a>
        </nav>
        <a
          href={waLink("Hola Electrilujos CP, quiero hacer una consulta.")}
          target="_blank"
          rel="noopener noreferrer"
          className="ml-auto inline-flex items-center gap-2 rounded-full bg-wa px-4 py-2 text-sm font-bold text-white shadow-lg shadow-black/20 hover:bg-wa-600 md:ml-0"
        >
          <IconWhatsApp className="size-4" />
          <span className="hidden sm:inline">{NEGOCIO.whatsappVisible}</span>
          <span className="sm:hidden">WhatsApp</span>
        </a>
      </div>
    </header>
  );
}
