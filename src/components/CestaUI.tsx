"use client";

import { useEffect, useState } from "react";
import { cop, waLink } from "@/lib/negocio";
import { linkPedido, useCesta } from "./Cesta";
import { Stepper } from "./ProductoCard";
import { IconBasura, IconLista, IconWhatsApp, IconX } from "./Iconos";

const KEY_VEH = "electrilujos-vehiculo-v1";

export default function CestaUI() {
  const { items, totalItems, total, abierta, setAbierta, quitar, vaciar } = useCesta();
  const [vehiculo, setVehiculo] = useState("");

  useEffect(() => {
    try {
      setVehiculo(localStorage.getItem(KEY_VEH) ?? "");
    } catch {}
  }, []);
  useEffect(() => {
    try {
      localStorage.setItem(KEY_VEH, vehiculo);
    } catch {}
  }, [vehiculo]);

  useEffect(() => {
    if (!abierta) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setAbierta(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [abierta, setAbierta]);

  useEffect(() => {
    if (abierta && items.length === 0) setAbierta(false);
  }, [abierta, items.length, setAbierta]);

  const hayItems = totalItems > 0;

  return (
    <>
      {/* Botón flotante de WhatsApp (sube cuando aparece la barra) */}
      <a
        href={waLink("Hola Electrilujos CP, quiero hacer una consulta.")}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Escribir por WhatsApp"
        className={`fixed right-4 z-40 grid size-14 place-items-center rounded-full bg-wa text-white shadow-xl shadow-black/25 transition-all hover:scale-105 hover:bg-wa-600 ${
          hayItems ? "bottom-24" : "bottom-5"
        }`}
      >
        <IconWhatsApp className="size-7" />
      </a>

      {hayItems && (
        <div className="subir fixed inset-x-0 bottom-0 z-40 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
          <button
            type="button"
            onClick={() => setAbierta(true)}
            className="mx-auto flex w-full max-w-3xl items-center justify-between gap-3 rounded-2xl bg-navy px-5 py-4 text-left text-white shadow-2xl shadow-navy/40 ring-2 ring-naranja hover:bg-navy-700"
          >
            <span className="flex items-center gap-2 text-sm font-bold whitespace-nowrap sm:gap-3 sm:text-base">
              <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-naranja">
                <IconLista className="size-5" />
              </span>
              Ver lista ({totalItems} {totalItems === 1 ? "ítem" : "ítems"})
            </span>
            <span className="flex flex-col items-end text-right text-xs leading-tight sm:flex-row sm:items-baseline sm:gap-1 sm:text-base">
              <span className="text-white/70">— Total est:</span>
              <span className="font-display text-lg font-extrabold whitespace-nowrap sm:text-xl">{cop(total)} COP</span>
            </span>
          </button>
        </div>
      )}

      {abierta && (
        <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-labelledby="titulo-cesta">
          <button type="button" className="absolute inset-0 bg-navy-900/60 backdrop-blur-sm" aria-label="Cerrar" onClick={() => setAbierta(false)} />
          <aside className="deslizar absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-white shadow-2xl">
            <header className="flex items-center justify-between bg-navy px-5 py-4 text-white">
              <h2 id="titulo-cesta" className="font-display text-2xl font-extrabold uppercase">
                Lista de cotización
              </h2>
              <button type="button" onClick={() => setAbierta(false)} className="grid size-10 place-items-center rounded-full hover:bg-white/10" aria-label="Cerrar">
                <IconX />
              </button>
            </header>

            <ul className="flex-1 divide-y divide-slate-200 overflow-y-auto px-5">
              {items.map((i) => (
                <li key={i.id} className="flex gap-3 py-4">
                  <div className="min-w-0 flex-1">
                    <p className="font-mono text-xs font-bold text-naranja-600">REF {i.referencia}</p>
                    <p className="leading-snug font-bold text-navy">{i.nombre}</p>
                    {i.marca && <p className="text-sm text-slate-500">{i.marca}</p>}
                    <div className="mt-2 flex items-center gap-3">
                      <Stepper id={i.id} compacto />
                      <button type="button" onClick={() => quitar(i.id)} className="text-slate-400 hover:text-red-600" aria-label={`Quitar ${i.nombre}`}>
                        <IconBasura className="size-5" />
                      </button>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-slate-500">{cop(i.precioCOP)} c/u</p>
                    <p className="font-bold tabular-nums">{cop(i.precioCOP * i.cantidad)}</p>
                  </div>
                </li>
              ))}
            </ul>

            <footer className="space-y-4 border-t border-slate-200 bg-papel p-5">
              <label className="block">
                <span className="mb-1 block text-sm font-bold text-navy">Vehículo / modelo / año (opcional)</span>
                <input
                  value={vehiculo}
                  onChange={(e) => setVehiculo(e.target.value)}
                  placeholder="Ej: Chevrolet NPR 2015"
                  className="h-12 w-full rounded-xl border-2 border-slate-300 bg-white px-4 outline-none focus:border-navy focus:ring-4 focus:ring-cian/30"
                />
              </label>
              <div className="flex items-baseline justify-between">
                <span className="font-semibold text-slate-600">Total estimado</span>
                <span className="font-display text-3xl font-extrabold text-navy">{cop(total)}</span>
              </div>
              <p className="text-xs text-slate-500">Precios de referencia. Confirmamos disponibilidad y valor final por WhatsApp.</p>
              <a
                href={linkPedido(items, total, vehiculo)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-wa px-5 py-4 text-lg font-bold text-white shadow-lg hover:bg-wa-600"
              >
                <IconWhatsApp className="size-6" /> Enviar pedido por WhatsApp
              </a>
              <button type="button" onClick={vaciar} className="w-full text-sm font-semibold text-slate-500 hover:text-red-600">
                Vaciar lista
              </button>
            </footer>
          </aside>
        </div>
      )}
    </>
  );
}
