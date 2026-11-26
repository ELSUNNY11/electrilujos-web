import Image from "next/image";
import { NEGOCIO, waLink } from "@/lib/negocio";
import { IconFlecha, IconReloj, IconWhatsApp } from "./Iconos";

const BANNERS = ["BOMBILLERIA", "ALTERNADORES-ARRANQUES", "MEDIDORES-VELOCIDAD"];

export default function Portada() {
  return (
    <section id="inicio" className="relative overflow-hidden bg-navy text-white">
      {/* Fondo: destello cian + puntos */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="chispa absolute -top-1/3 left-1/4 h-[160%] w-40 bg-gradient-to-b from-transparent via-cian/30 to-transparent blur-2xl" />
        <div className="dots absolute top-8 right-6 h-28 w-40 text-white/15" />
        <div className="dots absolute bottom-10 left-4 h-24 w-24 text-white/10" />
      </div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 pt-12 pb-20 md:grid-cols-[1.1fr_1fr] md:pt-20 md:pb-28">
        <div className="entrar">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-sm font-semibold text-cian ring-1 ring-cian/30">
            <IconReloj className="size-4" /> {NEGOCIO.atencion} · Medellín
          </p>
          <h1 className="font-display text-5xl leading-[0.92] font-extrabold uppercase sm:text-6xl lg:text-7xl">
            La variedad
            <br />
            <span className="text-naranja">que buscas</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/80">{NEGOCIO.descripcion}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#catalogo"
              className="inline-flex items-center gap-2 rounded-xl bg-naranja px-6 py-3.5 text-base font-bold text-white shadow-xl shadow-naranja/25 hover:bg-naranja-600"
            >
              Ver catálogo <IconFlecha className="size-5" />
            </a>
            <a
              href={waLink("Hola Electrilujos CP, necesito cotizar un repuesto.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-base font-bold text-navy hover:bg-cian/90"
            >
              <IconWhatsApp className="size-5 text-wa" /> Cotizar por WhatsApp
            </a>
          </div>
          <dl className="mt-10 grid max-w-md grid-cols-3 gap-4 border-t border-white/15 pt-6">
            {[
              ["22", "categorías"],
              ["+2.000", "referencias"],
              ["24 h", "atención"],
            ].map(([n, l]) => (
              <div key={l}>
                <dt className="sr-only">{l}</dt>
                <dd className="font-display text-3xl font-extrabold text-cian">{n}</dd>
                <dd className="text-sm text-white/70">{l}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Abanico de piezas gráficas reales */}
        <div className="relative mx-auto aspect-square w-full max-w-md" aria-hidden="true">
          {BANNERS.map((b, i) => (
            <div
              key={b}
              className="entrar absolute inset-0 overflow-hidden rounded-3xl shadow-2xl shadow-black/40 ring-1 ring-white/20"
              style={{
                transform: `translate(${(i - 1) * 22}%, ${i === 1 ? 0 : 6}%) rotate(${(i - 1) * 9}deg) scale(${i === 1 ? 0.88 : 0.74})`,
                zIndex: i === 1 ? 3 : 1,
                animationDelay: `${0.15 + i * 0.12}s`,
              }}
            >
              <Image src={`/categorias/${b}.jpeg`} alt="" fill sizes="(min-width: 768px) 420px, 90vw" className="object-cover" priority={i === 1} />
            </div>
          ))}
        </div>
      </div>
      <div className="absolute inset-x-0 bottom-0 h-6 bg-papel [clip-path:polygon(0_100%,100%_0,100%_100%)]" aria-hidden="true" />
    </section>
  );
}
