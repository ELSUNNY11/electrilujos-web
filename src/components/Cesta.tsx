"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { Producto } from "@/lib/productos";
import { cop, waLink } from "@/lib/negocio";

export type ItemCesta = {
  id: string;
  referencia: string;
  nombre: string;
  marca: string;
  precioCOP: number;
  cantidad: number;
};

type Ctx = {
  items: ItemCesta[];
  cantidadDe: (id: string) => number;
  agregar: (p: Producto) => void;
  cambiar: (id: string, delta: number) => void;
  quitar: (id: string) => void;
  vaciar: () => void;
  totalItems: number;
  total: number;
  abierta: boolean;
  setAbierta: (v: boolean) => void;
};

const CestaCtx = createContext<Ctx | null>(null);
const KEY = "electrilujos-cesta-v1";

export function CestaProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<ItemCesta[]>([]);
  const [cargada, setCargada] = useState(false);
  const [abierta, setAbierta] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setItems(parsed.filter((i) => i && typeof i.id === "string" && i.cantidad > 0));
      }
    } catch {}
    setCargada(true);
  }, []);

  useEffect(() => {
    if (!cargada) return;
    try {
      localStorage.setItem(KEY, JSON.stringify(items));
    } catch {}
  }, [items, cargada]);

  const agregar = useCallback((p: Producto) => {
    setItems((prev) => {
      const ex = prev.find((i) => i.id === p.id);
      if (ex) return prev.map((i) => (i.id === p.id ? { ...i, cantidad: i.cantidad + 1 } : i));
      return [
        ...prev,
        { id: p.id, referencia: p.referencia, nombre: p.nombre, marca: p.marca, precioCOP: p.precioCOP, cantidad: 1 },
      ];
    });
  }, []);

  const cambiar = useCallback((id: string, delta: number) => {
    setItems((prev) =>
      prev.map((i) => (i.id === id ? { ...i, cantidad: i.cantidad + delta } : i)).filter((i) => i.cantidad > 0),
    );
  }, []);

  const quitar = useCallback((id: string) => setItems((prev) => prev.filter((i) => i.id !== id)), []);
  const vaciar = useCallback(() => setItems([]), []);

  const value = useMemo<Ctx>(() => {
    const totalItems = items.reduce((s, i) => s + i.cantidad, 0);
    const total = items.reduce((s, i) => s + i.cantidad * i.precioCOP, 0);
    return {
      items,
      cantidadDe: (id) => items.find((i) => i.id === id)?.cantidad ?? 0,
      agregar,
      cambiar,
      quitar,
      vaciar,
      totalItems,
      total,
      abierta,
      setAbierta,
    };
  }, [items, agregar, cambiar, quitar, vaciar, abierta]);

  return <CestaCtx.Provider value={value}>{children}</CestaCtx.Provider>;
}

export function useCesta() {
  const c = useContext(CestaCtx);
  if (!c) throw new Error("useCesta debe usarse dentro de CestaProvider");
  return c;
}

export function mensajePedido(items: ItemCesta[], total: number, vehiculo: string) {
  const lineas = items.map(
    (i, n) =>
      `${n + 1}. *${i.referencia}* — ${i.nombre}${i.marca ? ` (${i.marca})` : ""}\n   Cant: ${i.cantidad} × ${cop(i.precioCOP)} = ${cop(
        i.cantidad * i.precioCOP,
      )}`,
  );
  return [
    "Hola Electrilujos CP 👋, quiero cotizar este pedido:",
    "",
    ...lineas,
    "",
    `*Total estimado: ${cop(total)} COP*`,
    vehiculo.trim() ? `Vehículo / modelo / año: ${vehiculo.trim()}` : "",
    "",
    "Quedo atento a disponibilidad y precio final. ¡Gracias!",
  ]
    .filter((l, idx, arr) => !(l === "" && arr[idx - 1] === ""))
    .join("\n");
}

export const linkPedido = (items: ItemCesta[], total: number, vehiculo: string) =>
  waLink(mensajePedido(items, total, vehiculo));
