"use client";

import Link from "next/link";
import Script from "next/script";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { useCart } from "@/lib/cart";
import { img } from "@/lib/products";
import { naira, site, waLink } from "@/lib/site";
import { newRef, saveOrder, type Order } from "@/lib/orders";
import { track } from "@/lib/track";
import { ArrowIcon, PinIcon } from "@/components/Icons";

declare global {
  interface Window {
    PaystackPop?: new () => {
      newTransaction: (o: {
        key: string; email: string; amount: number; currency?: string; reference: string;
        metadata?: unknown; onSuccess: (t: { reference: string }) => void; onCancel: () => void;
      }) => void;
    };
  }
}

const PK = process.env.NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY || "";

export default function CheckoutForm() {
  const router = useRouter();
  const { items, subtotal, clear } = useCart();
  const [method, setMethod] = useState<"delivery" | "pickup">("delivery");
  const [zone, setZone] = useState(site.delivery[0].id);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const started = useRef(false);
  const submitting = useRef(false); // guards against duplicate orders (brief §19)

  const fee = method === "delivery" ? site.delivery.find((d) => d.id === zone)!.fee : 0;
  const total = subtotal + fee;

  useEffect(() => {
    if (items.length && !started.current) {
      started.current = true;
      track("begin_checkout", { value: subtotal, currency: "NGN", num_items: items.length, content_ids: items.map((i) => i.id) });
    }
  }, [items, subtotal]);

  if (!items.length && !busy) {
    return (
      <div className="flex min-h-[50vh] flex-col items-center justify-center text-center">
        <p className="display text-5xl">Your bag is empty.</p>
        <Link href="/shop" className="mt-6 rounded-full bg-ink px-6 py-3 text-sm text-ivory">Continue shopping</Link>
      </div>
    );
  }

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting.current) return;
    const f = new FormData(e.currentTarget);
    const v = (k: string) => String(f.get(k) || "").trim();
    const err: Record<string, string> = {};
    if (v("name").length < 2) err.name = "Enter your full name";
    if (!/^(\+?234|0)[789][01]\d{8}$/.test(v("phone").replace(/\s/g, ""))) err.phone = "Enter a valid Nigerian phone number";
    if (PK && !/^\S+@\S+\.\S+$/.test(v("email"))) err.email = "Email is needed for your payment receipt";
    if (!PK && v("email") && !/^\S+@\S+\.\S+$/.test(v("email"))) err.email = "Check your email address";
    if (method === "delivery" && v("address").length < 8) err.address = "Enter a full delivery address";
    setErrors(err);
    if (Object.keys(err).length) {
      document.getElementById(`f-${Object.keys(err)[0]}`)?.focus();
      return;
    }
    submitting.current = true;
    setBusy(true);

    const order: Order = {
      ref: newRef(),
      createdAt: new Date().toISOString(),
      customer: { name: v("name"), phone: v("phone"), email: v("email"), consent: f.get("consent") === "on" },
      fulfilment: { method, zone: method === "delivery" ? zone : undefined, address: v("address") || undefined, notes: v("notes") || undefined },
      items: items.map((i) => ({ id: i.id, sku: i.product.sku, title: i.product.title, size: i.size, colour: i.colour, qty: i.qty, unit: i.unit, image: i.product.images[0] })),
      subtotal, delivery: fee, total,
      payment: { provider: PK ? "paystack" : "whatsapp", status: "pending" },
      status: "new",
    };
    saveOrder(order);
    track("order_request", { order_ref: order.ref, value: total, currency: "NGN", channel: "website", content_ids: order.items.map((i) => i.id) });

    const finish = (o: Order) => {
      saveOrder(o);
      clear();
      router.push(`/order/${o.ref}`);
    };

    if (PK && window.PaystackPop) {
      setMsg("Opening secure payment…");
      new window.PaystackPop().newTransaction({
        key: PK,
        email: order.customer.email,
        amount: total * 100,
        currency: "NGN",
        reference: order.ref,
        metadata: { order_ref: order.ref, phone: order.customer.phone },
        onSuccess: async (t) => {
          setMsg("Confirming your payment…");
          let paid = false;
          try {
            const r = await fetch(`/api/paystack/verify?reference=${encodeURIComponent(t.reference)}`);
            const j = await r.json();
            paid = j.status === "success" && j.amount === total * 100;
          } catch {}
          const o: Order = { ...order, payment: { provider: "paystack", status: paid ? "paid" : "pending", reference: t.reference } };
          if (paid) track("purchase", { order_ref: o.ref, value: total, currency: "NGN", content_ids: o.items.map((i) => i.id), transaction_id: t.reference });
          finish(o);
        },
        onCancel: () => {
          submitting.current = false;
          setBusy(false);
          setMsg("Payment was cancelled. Your bag is still here.");
        },
      });
    } else {
      finish(order);
    }
  };

  const field = "mt-1.5 w-full rounded-xl border border-line bg-ivory px-4 py-3.5 outline-none transition-colors focus:border-ink aria-[invalid=true]:border-[#B3261E]";

  return (
    <>
      {PK && <Script src="https://js.paystack.co/v2/inline.js" strategy="afterInteractive" />}
      <form onSubmit={submit} noValidate className="grid gap-10 lg:grid-cols-[1fr_440px] lg:gap-16">
        <div className="space-y-12">
          <Step n="01" title="Your details">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field id="name" label="Full name" error={errors.name}><input id="f-name" name="name" autoComplete="name" aria-invalid={!!errors.name} className={field} /></Field>
              <Field id="phone" label="Phone (WhatsApp preferred)" error={errors.phone}><input id="f-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="0803 000 0000" aria-invalid={!!errors.phone} className={field} /></Field>
              <Field id="email" label={PK ? "Email (for your receipt)" : "Email (optional)"} error={errors.email} className="sm:col-span-2"><input id="f-email" name="email" type="email" autoComplete="email" aria-invalid={!!errors.email} className={field} /></Field>
            </div>
            <label className="mt-4 flex items-start gap-3 text-sm text-mute">
              <input type="checkbox" name="consent" className="mt-1 accent-ink" />
              Send me order updates and new arrivals on WhatsApp. You can opt out anytime.
            </label>
          </Step>

          <Step n="02" title="Delivery or pickup">
            <div className="grid gap-3 sm:grid-cols-2" role="radiogroup" aria-label="Fulfilment method">
              {(["delivery", "pickup"] as const).map((m) => (
                <button key={m} type="button" role="radio" aria-checked={method === m} onClick={() => setMethod(m)}
                  className={`relative rounded-2xl border p-5 text-left transition-all ${method === m ? "border-ink bg-ink text-ivory" : "border-line hover:border-ink"}`}>
                  <p className="font-medium">{m === "delivery" ? "Deliver to me" : "Pick up in store"}</p>
                  <p className={`mt-1 text-sm ${method === m ? "text-ivory/70" : "text-mute"}`}>{m === "delivery" ? "Owerri, Imo or nationwide" : "Free · around IMSU Junction"}</p>
                  {method === m && <motion.span layoutId="fulfil-dot" className="absolute right-4 top-4 h-3 w-3 rounded-full bg-lime" />}
                </button>
              ))}
            </div>
            <AnimatePresence mode="wait">
              {method === "delivery" ? (
                <motion.div key="d" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="mt-6 space-y-4">
                  <fieldset>
                    <legend className="text-sm mb-2">Delivery area</legend>
                    <div className="space-y-2">
                      {site.delivery.map((d) => (
                        <label key={d.id} className={`flex cursor-pointer items-center justify-between rounded-xl border px-4 py-3.5 text-sm transition-colors ${zone === d.id ? "border-ink" : "border-line"}`}>
                          <span className="flex items-center gap-3">
                            <input type="radio" name="zone" value={d.id} checked={zone === d.id} onChange={() => setZone(d.id)} className="accent-ink" />
                            {d.label} <span className="text-mute">· {d.eta}</span>
                          </span>
                          <span className="tabular-nums">{naira(d.fee)}</span>
                        </label>
                      ))}
                    </div>
                  </fieldset>
                  <Field id="address" label="Delivery address" error={errors.address}><textarea id="f-address" name="address" rows={3} autoComplete="street-address" aria-invalid={!!errors.address} className={field} /></Field>
                  <Field id="notes" label="Delivery notes (optional)"><input id="f-notes" name="notes" placeholder="Landmark, gate colour, best time…" className={field} /></Field>
                </motion.div>
              ) : (
                <motion.div key="p" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="mt-6 flex gap-4 rounded-2xl bg-ivory-2 p-5 text-sm">
                  <PinIcon className="w-5 h-5 shrink-0" />
                  <div>
                    <p className="font-medium">{site.locationLine}</p>
                    <p className="mt-1 text-mute">We&apos;ll message you on WhatsApp when your order is ready to collect.</p>
                    <ul className="mt-3 space-y-0.5 text-mute">{site.hours.map((h) => <li key={h.d}>{h.d}: {h.t}</li>)}</ul>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </Step>

          <Step n="03" title="Payment">
            <div className="rounded-2xl border border-line p-5 text-sm">
              {PK ? (
                <p>Pay securely with <strong>Paystack</strong> — card, bank transfer or USSD. Your payment is verified before your order is confirmed.</p>
              ) : (
                <p>Place your order and we&apos;ll confirm availability and send payment details on WhatsApp within minutes.</p>
              )}
            </div>
          </Step>
        </div>

        {/* Summary */}
        <aside>
          <div className="lg:sticky lg:top-28 rounded-3xl bg-ink p-6 md:p-8 text-ivory">
            <p className="display text-3xl">Order summary</p>
            <ul className="mt-6 space-y-4 max-h-[40vh] overflow-y-auto pr-1" data-lenis-prevent>
              {items.map((i) => (
                <li key={`${i.id}-${i.size}-${i.colour}`} className="flex gap-4">
                  <div className="relative">
                    <img src={img(i.product.images[0], 160, 200)} alt="" className="h-20 w-16 object-cover" />
                    <span className="absolute -right-2 -top-2 grid h-5 w-5 place-items-center rounded-full bg-lime text-[10px] font-bold text-ink">{i.qty}</span>
                  </div>
                  <div className="flex-1 text-sm">
                    <p>{i.product.title}</p>
                    <p className="text-ivory/50 text-xs mt-1">{i.size} · {i.colour}</p>
                  </div>
                  <p className="text-sm tabular-nums">{naira(i.total)}</p>
                </li>
              ))}
            </ul>
            <dl className="mt-6 space-y-2 border-t border-ivory/15 pt-5 text-sm">
              <div className="flex justify-between"><dt className="text-ivory/60">Subtotal</dt><dd className="tabular-nums">{naira(subtotal)}</dd></div>
              <div className="flex justify-between"><dt className="text-ivory/60">{method === "pickup" ? "Store pickup" : "Delivery"}</dt><dd className="tabular-nums">{fee ? naira(fee) : "Free"}</dd></div>
              <div className="flex justify-between border-t border-ivory/15 pt-4 text-lg"><dt>Total</dt>
                <dd className="tabular-nums"><motion.span key={total} initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} className="inline-block">{naira(total)}</motion.span></dd>
              </div>
            </dl>
            <button type="submit" disabled={busy} className="group mt-6 flex w-full items-center justify-between rounded-full bg-lime px-6 py-4 font-semibold text-ink transition-colors hover:bg-ivory disabled:opacity-60">
              {busy ? msg || "Placing order…" : PK ? `Pay ${naira(total)}` : "Place order"}
              <ArrowIcon className="transition-transform group-hover:translate-x-1" />
            </button>
            {msg && !busy && <p className="mt-3 text-sm text-lime" role="status">{msg}</p>}
            <a href={waLink(`Hello ${site.name}, I'd like to order:\n${items.map((i) => `• ${i.product.title} (${i.product.sku}) — ${i.size}, ${i.colour} × ${i.qty}`).join("\n")}\nTotal: ${naira(subtotal)}`)}
              target="_blank" rel="noopener noreferrer"
              onClick={() => track("whatsapp_click", { placement: "checkout", value: subtotal })}
              className="mt-4 block text-center text-sm text-ivory/70 underline underline-offset-4 hover:text-lime">
              Prefer to order on WhatsApp instead?
            </a>
          </div>
        </aside>
      </form>
    </>
  );
}

function Step({ n, title, children }: { n: string; title: string; children: React.ReactNode }) {
  return (
    <section>
      <div className="mb-6 flex items-baseline gap-4 border-b border-line pb-4">
        <span className="display text-2xl text-mute">{n}</span>
        <h2 className="display text-4xl">{title}</h2>
      </div>
      {children}
    </section>
  );
}
function Field({ id, label, error, children, className = "" }: { id: string; label: string; error?: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={className}>
      <label htmlFor={`f-${id}`} className="text-sm">{label}</label>
      {children}
      {error && <p className="mt-1.5 text-xs text-[#B3261E]" role="alert">{error}</p>}
    </div>
  );
}
