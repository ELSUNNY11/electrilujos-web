"use client";

import Image from "next/image";
import type { Producto } from "@/lib/productos";
import { cop, waLink } from "@/lib/negocio";
import { categoriaPorSlug } from "@/data/categorias";
import { useCesta } from "./Cesta";

const VEHICULO: Record<string, string> = { liviano: "Liviano", campero: "Campero", pesado: "Pesado" };

export function Stepper({ id, compacto = false }: { id: string; compacto?: boolean }) {
  const { cantidadDe, cambiar } = useCesta();
  const n = cantidadDe(id);
  const btn = `grid place-items-center font-bold text-navy hover:bg-navy hover:text-white ${compacto ? "size-8" : "size-10"}`;
  return (
    <div className="inline-flex items-center overflow-hidden rounded-lg border-2 border-navy bg-white">
      <button type="button" onClick={() => cambiar(id, -1)} className={btn} aria-label="Quitar uno">
        −
      </button>
      <span className={`min-w-8 text-center font-bold tabular-nums ${compacto ? "text-sm" : ""}`} aria-live="polite">
        {n}
      </span>
      <button type="button" onClick={() => cambiar(id, 1)} className={btn} aria-label="Agregar uno">
        +
      </button>
    </div>
  );
}

export default function ProductoCard({ p, mostrarCategoria = false }: { p: Producto; mostrarCategoria?: boolean }) {
  const { cantidadDe, agregar } = useCesta();
  const enCesta = cantidadDe(p.id) > 0;
  const cat = categoriaPorSlug(p.categoriaSlug);

  return (
    <article className="entrar flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-lg">
      <div className="relative aspect-[4/3] bg-slate-100">
        <Image src={p.imagen} alt={p.nombre} fill sizes="(min-width: 1024px) 300px, (min-width: 640px) 45vw, 90vw" className="object-cover" />
        <span
          className={`absolute top-3 left-3 rounded-full px-2.5 py-1 text-xs font-bold ${
            p.disponible ? "bg-wa text-white" : "bg-slate-800 text-white"
          }`}
        >
          {p.disponible ? "Disponible" : "Por encargo"}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <p className="font-mono text-sm font-bold tracking-tight text-naranja-600">REF {p.referencia}</p>
        <h3 className="text-lg leading-snug font-bold text-navy">{p.nombre}</h3>
        <div className="flex flex-wrap gap-1.5 text-xs font-semibold">
          {p.marca && <span className="rounded bg-navy/8 px-2 py-0.5 text-navy">{p.marca}</span>}
          <span className="rounded bg-cian/15 px-2 py-0.5 text-sky-800">{VEHICULO[p.vehiculo] ?? p.vehiculo}</span>
          {mostrarCategoria && cat && <span className="rounded bg-naranja/10 px-2 py-0.5 text-naranja-600">{cat.nombre}</span>}
        </div>
        <div className="mt-auto flex items-end justify-between gap-3 pt-3">
          <div>
            <p className="text-xs text-slate-500">Precio est.</p>
            <p className="font-display text-2xl font-extrabold text-tinta">{p.precioCOP > 0 ? cop(p.precioCOP) : "Consultar"}</p>
          </div>
          {enCesta ? (
            <Stepper id={p.id} />
          ) : p.disponible ? (
            <button
              type="button"
              onClick={() => agregar(p)}
              className="rounded-lg bg-navy px-4 py-2.5 text-sm font-bold text-white hover:bg-navy-700"
            >
              + Agregar
            </button>
          ) : (
            <a
              href={waLink(`Hola, ¿cuándo llega la referencia ${p.referencia} (${p.nombre})?`)}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border-2 border-navy px-3 py-2 text-sm font-bold text-navy hover:bg-navy hover:text-white"
            >
              Consultar
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
