"use client";

// Order records. For the demo these live in the browser; the same shape is
// written to the Supabase `orders` table once the database is connected.
export type Order = {
  ref: string;
  createdAt: string;
  customer: { name: string; phone: string; email: string; consent: boolean };
  fulfilment: { method: "delivery" | "pickup"; zone?: string; address?: string; notes?: string };
  items: { id: string; sku: string; title: string; size: string; colour: string; qty: number; unit: number; image: string }[];
  subtotal: number;
  delivery: number;
  total: number;
  payment: { provider: "paystack" | "whatsapp"; status: "pending" | "paid" | "failed"; reference?: string };
  status: "new" | "confirmed" | "ready" | "dispatched" | "completed" | "cancelled";
};

const KEY = "kgf_orders_v1";

export const newRef = () => {
  const d = new Date();
  const ymd = `${String(d.getFullYear()).slice(2)}${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getDate()).padStart(2, "0")}`;
  return `KGF-${ymd}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
};

export function saveOrder(o: Order) {
  try {
    const all: Order[] = JSON.parse(localStorage.getItem(KEY) || "[]");
    const i = all.findIndex((x) => x.ref === o.ref);
    if (i >= 0) all[i] = o;
    else all.unshift(o);
    localStorage.setItem(KEY, JSON.stringify(all.slice(0, 50)));
  } catch {}
}

export function getOrder(ref: string): Order | null {
  try {
    const all: Order[] = JSON.parse(localStorage.getItem(KEY) || "[]");
    return all.find((x) => x.ref === ref) ?? null;
  } catch {
    return null;
  }
}
