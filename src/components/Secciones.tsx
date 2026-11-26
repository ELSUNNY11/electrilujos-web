import Image from "next/image";
import { NEGOCIO, waLink } from "@/lib/negocio";
import { IconPin, IconRayo, IconReloj, IconWhatsApp } from "./Iconos";

export function Nosotros() {
  const puntos = [
    { t: "Livianos, camperos y pesados", d: "Repuestos eléctricos y accesorios para todo tipo de vehículo, de la bombillería al arranque." },
    { t: "Marcas que responden", d: "Hella, Narva, KTC, WAI, Veethree, Pollak, Centelsa y más, con garantía de origen." },
    { t: "Respuesta inmediata", d: "Atención 24 horas por WhatsApp: envía la referencia o una foto y te cotizamos al momento." },
  ];
  return (
    <section id="nosotros" className="bg-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 md:grid-cols-[1fr_1.2fr] md:items-center md:py-24">
        <div className="relative mx-auto w-full max-w-sm">
          <div className="dots absolute -top-4 -left-4 h-24 w-24 text-naranja/40" aria-hidden="true" />
          <Image src="/LOGO.jpeg" alt="Logo Electrilujos CP S.A.S." width={640} height={640} className="relative rounded-full shadow-2xl shadow-navy/30" />
        </div>
        <div>
          <p className="font-display text-sm font-bold tracking-[0.2em] text-naranja uppercase">Quiénes somos</p>
          <h2 className="font-display mt-2 text-4xl font-extrabold text-navy uppercase md:text-5xl">{NEGOCIO.nombre}</h2>
          <p className="mt-4 text-lg leading-relaxed text-slate-700">{NEGOCIO.descripcion}</p>
          <ul className="mt-8 space-y-5">
            {puntos.map((p) => (
              <li key={p.t} className="flex gap-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-navy text-cian">
                  <IconRayo className="size-5" />
                </span>
                <div>
                  <h3 className="font-bold text-navy">{p.t}</h3>
                  <p className="text-slate-600">{p.d}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function Ubicacion() {
  return (
    <section id="ubicacion" className="mx-auto max-w-7xl px-4 py-16 md:py-24">
      <div className="grid overflow-hidden rounded-3xl bg-navy text-white shadow-xl md:grid-cols-2">
        <div className="flex flex-col justify-center gap-6 p-8 md:p-12">
          <p className="font-display text-sm font-bold tracking-[0.2em] text-cian uppercase">Visítanos</p>
          <h2 className="font-display text-4xl font-extrabold uppercase md:text-5xl">
            En el centro de <span className="text-naranja">Medellín</span>
          </h2>
          <ul className="space-y-4 text-lg">
            <li className="flex gap-3">
              <IconPin className="mt-1 size-6 shrink-0 text-naranja" />
              <a href={NEGOCIO.mapsUrl} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:underline">
                {NEGOCIO.direccion}
              </a>
            </li>
            <li className="flex gap-3">
              <IconReloj className="mt-1 size-6 shrink-0 text-naranja" />
              <span>{NEGOCIO.atencion} · consultas inmediatas por WhatsApp</span>
            </li>
            <li className="flex gap-3">
              <IconWhatsApp className="mt-1 size-6 shrink-0 text-naranja" />
              <a href={waLink()} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:underline">
                {NEGOCIO.whatsappVisible}
              </a>
            </li>
          </ul>
          <div className="flex flex-wrap gap-3">
            <a
              href={NEGOCIO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-naranja px-5 py-3.5 font-bold text-white hover:bg-naranja-600"
            >
              <IconPin className="size-5" /> Cómo llegar en Google Maps
            </a>
            <a
              href={waLink("Hola Electrilujos CP, ¿me confirman disponibilidad para pasar a la tienda?")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3.5 font-bold text-navy hover:bg-cian"
            >
              <IconWhatsApp className="size-5 text-wa" /> Escribir
            </a>
          </div>
        </div>
        <div className="relative min-h-[320px] bg-slate-200">
          <iframe
            title="Mapa de Electrilujos CP"
            src={NEGOCIO.mapsEmbed}
            className="absolute inset-0 h-full w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  );
}

export function Pie() {
  return (
    <footer className="bg-navy-900 pb-28 text-white/70">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-10 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <Image src="/LOGO.jpeg" alt="" width={48} height={48} className="rounded-full" />
          <div>
            <p className="font-display text-lg font-extrabold text-white uppercase">{NEGOCIO.nombre}</p>
            <p className="text-sm">{NEGOCIO.eslogan}</p>
          </div>
        </div>
        <p className="text-sm">
          <a href={NEGOCIO.mapsUrl} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:text-white hover:underline">
            {NEGOCIO.direccion}
          </a>
          <br />
          WhatsApp {NEGOCIO.whatsappVisible} · {NEGOCIO.atencion}
        </p>
        <p className="text-xs">© {new Date().getFullYear()} Electrilujos CP S.A.S.</p>
      </div>
    </footer>
  );
}
