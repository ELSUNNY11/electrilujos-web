"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { CATEGORIAS, categoriaPorSlug, type Categoria } from "@/data/categorias";
import { buscar, contarPorCategoria, normalizar } from "@/lib/productos";
import { waLink } from "@/lib/negocio";
import ProductoCard from "./ProductoCard";
import { IconAtras, IconBuscar, IconCaja, IconWhatsApp, IconX } from "./Iconos";

function leerCategoriaUrl() {
  if (typeof window === "undefined") return null;
  const s = new URLSearchParams(window.location.search).get("categoria");
  return s && categoriaPorSlug(s) ? s : null;
}

export default function Catalogo() {
  const [q, setQ] = useState("");
  const [slug, setSlug] = useState<string | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setSlug(leerCategoriaUrl());
    const onPop = () => setSlug(leerCategoriaUrl());
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  const seleccionar = (s: string | null) => {
    setSlug(s);
    const url = new URL(window.location.href);
    if (s) url.searchParams.set("categoria", s);
    else url.searchParams.delete("categoria");
    url.hash = "catalogo";
    window.history.pushState(null, "", url);
    requestAnimationFrame(() => panelRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
  };

  const categoria = slug ? categoriaPorSlug(slug) ?? null : null;
  const resultados = useMemo(() => buscar(q, slug), [q, slug]);
  const categoriasCoinciden = useMemo(() => {
    const n = normalizar(q.trim());
    if (!n) return CATEGORIAS;
    return CATEGORIAS.filter((c) => normalizar([c.nombre, ...c.marcas, c.nota ?? ""].join(" ")).includes(n));
  }, [q]);

  const buscando = q.trim().length > 0;

  return (
    <section id="catalogo" className="mx-auto max-w-7xl px-4 py-14 md:py-20">
      <div className="mb-8 flex flex-col gap-2">
        <p className="font-display text-sm font-bold tracking-[0.2em] text-naranja uppercase">Catálogo por categorías</p>
        <h2 className="font-display text-4xl font-extrabold text-navy uppercase md:text-5xl">Encuentra tu repuesto</h2>
        <p className="max-w-2xl text-slate-600">
          Busca por referencia (con o sin guiones), nombre, marca o tipo de vehículo. Si no lo ves, escríbenos: tenemos más de
          2.000 referencias en tienda.
        </p>
      </div>

      {/* Buscador global */}
      <div className="sticky top-16 z-30 -mx-4 mb-8 bg-papel/95 px-4 py-3 backdrop-blur">
        <label className="relative block">
          <span className="sr-only">Buscar repuesto</span>
          <IconBuscar className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={categoria ? `Buscar en ${categoria.nombre}…` : "Ej: H7, WAI12188, Hella, pesado, alternador…"}
            className="h-14 w-full rounded-2xl border-2 border-slate-300 bg-white pr-12 pl-12 text-lg font-medium shadow-sm outline-none placeholder:text-slate-400 focus:border-navy focus:ring-4 focus:ring-cian/30"
          />
          {q && (
            <button
              type="button"
              onClick={() => setQ("")}
              className="absolute top-1/2 right-3 grid size-8 -translate-y-1/2 place-items-center rounded-full text-slate-500 hover:bg-slate-100"
              aria-label="Limpiar búsqueda"
            >
              <IconX className="size-4" />
            </button>
          )}
        </label>
      </div>

      <div ref={panelRef} className="scroll-mt-36">
        {categoria ? (
          <PanelCategoria c={categoria} q={q} resultados={resultados} onVolver={() => seleccionar(null)} />
        ) : buscando ? (
          <div className="space-y-10">
            <div>
              <h3 className="mb-4 text-lg font-bold text-navy">
                {resultados.length} {resultados.length === 1 ? "producto" : "productos"} para “{q.trim()}”
              </h3>
              {resultados.length > 0 ? (
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {resultados.map((p) => (
                    <ProductoCard key={p.id} p={p} mostrarCategoria />
                  ))}
                </div>
              ) : (
                <SinResultados texto={`Busco la referencia o repuesto: ${q.trim()}`} />
              )}
            </div>
            {categoriasCoinciden.length > 0 && (
              <div>
                <h3 className="mb-4 text-lg font-bold text-navy">Categorías relacionadas</h3>
                <GrillaCategorias lista={categoriasCoinciden} onElegir={seleccionar} />
              </div>
            )}
          </div>
        ) : (
          <GrillaCategorias lista={CATEGORIAS} onElegir={seleccionar} />
        )}
      </div>
    </section>
  );
}

function GrillaCategorias({ lista, onElegir }: { lista: Categoria[]; onElegir: (s: string) => void }) {
  return (
    <ul className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
      {lista.map((c, i) => {
        const n = contarPorCategoria(c.slug);
        return (
          <li key={c.slug}>
            <button
              type="button"
              onClick={() => onElegir(c.slug)}
              className="group flex h-full w-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white text-left shadow-sm transition hover:-translate-y-1 hover:border-navy hover:shadow-xl focus-visible:outline-4 focus-visible:outline-cian"
            >
              {/* Imagen en flujo normal (no "fill"): siempre ocupa su alto, también en iOS */}
              <div className="relative block w-full overflow-hidden bg-slate-100">
                <Image
                  src={c.imagen}
                  alt={c.nombre}
                  width={1024}
                  height={1024}
                  sizes="(min-width: 1024px) 300px, (min-width: 768px) 33vw, 50vw"
                  loading={i < 6 ? "eager" : "lazy"}
                  className="block aspect-square h-auto w-full object-cover transition duration-500 group-hover:scale-105"
                />
                {n > 0 && (
                  <span className="absolute top-2 right-2 rounded-full bg-naranja px-2 py-0.5 text-xs font-bold text-white shadow">
                    {n} en línea
                  </span>
                )}
              </div>
              <div className="flex flex-1 flex-col gap-1 p-3 sm:p-4">
                <h3 className="font-display text-sm leading-tight font-bold text-navy uppercase sm:text-xl">{c.nombre}</h3>
                {(c.marcas.length > 0 || c.nota) && (
                  <p className="line-clamp-2 text-xs text-slate-500 sm:text-sm">{c.nota ?? c.marcas.join(" · ")}</p>
                )}
                <span className="mt-auto pt-1 text-xs font-bold text-naranja-600 group-hover:underline sm:pt-2 sm:text-sm">Ver productos →</span>
              </div>
            </button>
          </li>
        );
      })}
    </ul>
  );
}

function PanelCategoria({
  c,
  q,
  resultados,
  onVolver,
}: {
  c: Categoria;
  q: string;
  resultados: ReturnType<typeof buscar>;
  onVolver: () => void;
}) {
  const total = contarPorCategoria(c.slug);
  const msg = `Hola Electrilujos CP, quiero consultar una referencia en la categoría *${c.nombre}*.`;
  return (
    <div className="entrar">
      <button
        type="button"
        onClick={onVolver}
        className="mb-5 inline-flex items-center gap-2 rounded-lg px-2 py-1 font-bold text-navy hover:bg-navy/5"
      >
        <IconAtras className="size-5" /> Todas las categorías
      </button>

      <div className="cut-br grid overflow-hidden rounded-3xl bg-navy text-white md:grid-cols-[minmax(0,380px)_1fr]">
        <div className="relative aspect-square md:aspect-auto md:min-h-[380px]">
          <Image src={c.imagen} alt={c.nombre} fill sizes="(min-width: 768px) 380px, 100vw" className="object-cover" priority />
        </div>
        <div className="relative flex flex-col justify-center gap-4 p-6 md:p-10">
          <div className="dots pointer-events-none absolute top-6 right-6 h-16 w-28 text-white/15" aria-hidden="true" />
          <p className="font-display text-sm font-bold tracking-[0.2em] text-cian uppercase">Categoría</p>
          <h3 className="font-display text-4xl leading-none font-extrabold text-naranja uppercase md:text-5xl">{c.nombre}</h3>
          {c.nota && <p className="text-lg text-white/85">{c.nota}</p>}
          {c.marcas.length > 0 && (
            <div>
              <p className="mb-2 text-sm font-semibold text-white/60">Marcas destacadas</p>
              <ul className="flex flex-wrap gap-2">
                {c.marcas.map((m) => (
                  <li key={m} className="rounded-full bg-white px-3 py-1 text-sm font-bold text-navy">
                    {m}
                  </li>
                ))}
              </ul>
            </div>
          )}
          <a
            href={waLink(msg)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex w-fit items-center gap-2 rounded-xl bg-wa px-5 py-3.5 font-bold text-white shadow-lg shadow-black/25 hover:bg-wa-600"
          >
            <IconWhatsApp className="size-5" /> Consultar referencia en esta categoría por WhatsApp
          </a>
        </div>
      </div>

      <div className="mt-10">
        {total === 0 ? (
          <SinResultados
            titulo="Estamos cargando el catálogo en línea de esta categoría"
            descripcion={`Mientras tanto, cotiza directamente: tenemos ${c.nombre.toLowerCase()} en tienda para vehículos livianos, camperos y pesados.`}
            texto={msg}
          />
        ) : resultados.length === 0 ? (
          <SinResultados texto={`Busco en ${c.nombre}: ${q.trim()}`} />
        ) : (
          <>
            <h4 className="mb-4 text-lg font-bold text-navy">
              {resultados.length} {resultados.length === 1 ? "producto" : "productos"}
              {q.trim() && ` para “${q.trim()}”`}
            </h4>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {resultados.map((p) => (
                <ProductoCard key={p.id} p={p} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function SinResultados({
  titulo = "No encontramos esa referencia en línea",
  descripcion = "Nuestro inventario en tienda es mucho más amplio. Envíanos la referencia o una foto de la pieza y te respondemos de inmediato.",
  texto,
}: {
  titulo?: string;
  descripcion?: string;
  texto: string;
}) {
  return (
    <div className="flex flex-col items-center gap-4 rounded-3xl border-2 border-dashed border-slate-300 bg-white px-6 py-12 text-center">
      <div className="grid size-16 place-items-center rounded-2xl bg-navy/5 text-navy">
        <IconCaja className="size-8" />
      </div>
      <h4 className="font-display text-2xl font-bold text-navy uppercase">{titulo}</h4>
      <p className="max-w-lg text-slate-600">{descripcion}</p>
      <a
        href={waLink(texto)}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 rounded-xl bg-wa px-5 py-3 font-bold text-white hover:bg-wa-600"
      >
        <IconWhatsApp className="size-5" /> Cotizar por WhatsApp
      </a>
    </div>
  );
}
