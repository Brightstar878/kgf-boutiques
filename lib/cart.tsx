"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { products, priceOf, type Product } from "./products";
import { track } from "./track";

export type Line = { id: string; size: string; colour: string; qty: number };

type Ctx = {
  lines: Line[];
  items: (Line & { product: Product; unit: number; total: number })[];
  count: number;
  subtotal: number;
  open: boolean;
  setOpen: (v: boolean) => void;
  add: (l: Line, opts?: { silent?: boolean }) => void;
  setQty: (i: number, q: number) => void;
  remove: (i: number) => void;
  clear: () => void;
};

const CartCtx = createContext<Ctx | null>(null);
const KEY = "kgf_cart_v1";

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<Line[]>([]);
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setLines(JSON.parse(raw));
    } catch {}
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(KEY, JSON.stringify(lines));
    } catch {}
  }, [lines, ready]);

  const add = useCallback((l: Line, opts?: { silent?: boolean }) => {
    const p = products.find((x) => x.id === l.id);
    if (!p) return;
    const max = p.stock[l.size] ?? 0;
    if (max <= 0) return;
    setLines((cur) => {
      const i = cur.findIndex((c) => c.id === l.id && c.size === l.size && c.colour === l.colour);
      if (i >= 0) {
        const next = [...cur];
        next[i] = { ...next[i], qty: Math.min(max, next[i].qty + l.qty) };
        return next;
      }
      return [...cur, { ...l, qty: Math.min(max, l.qty) }];
    });
    track("add_to_cart", {
      content_ids: [p.id], content_type: "product", sku: p.sku, value: priceOf(p) * l.qty,
      currency: "NGN", size: l.size, colour: l.colour,
    });
    if (!opts?.silent) setOpen(true);
  }, []);

  const setQty = useCallback((i: number, q: number) => {
    setLines((cur) => {
      const next = [...cur];
      const p = products.find((x) => x.id === next[i]?.id);
      if (!p) return cur;
      next[i] = { ...next[i], qty: Math.max(1, Math.min(p.stock[next[i].size] ?? 1, q)) };
      return next;
    });
  }, []);

  const remove = useCallback((i: number) => setLines((cur) => cur.filter((_, j) => j !== i)), []);
  const clear = useCallback(() => setLines([]), []);

  const value = useMemo(() => {
    const items = lines
      .map((l) => {
        const product = products.find((x) => x.id === l.id);
        if (!product) return null;
        const unit = priceOf(product);
        return { ...l, product, unit, total: unit * l.qty };
      })
      .filter(Boolean) as Ctx["items"];
    return {
      lines, items, open, setOpen, add, setQty, remove, clear,
      count: items.reduce((a, b) => a + b.qty, 0),
      subtotal: items.reduce((a, b) => a + b.total, 0),
    };
  }, [lines, open, add, setQty, remove, clear]);

  return <CartCtx.Provider value={value}>{children}</CartCtx.Provider>;
}

export function useCart() {
  const c = useContext(CartCtx);
  if (!c) throw new Error("useCart outside CartProvider");
  return c;
}
