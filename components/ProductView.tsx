"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { img, srcSet, priceOf, stockState, collections, type Product } from "@/lib/products";
import { naira, site, waLink } from "@/lib/site";
import { useCart } from "@/lib/cart";
import { track } from "@/lib/track";
import { ArrowIcon, MinusIcon, PlusIcon, WhatsAppIcon } from "./Icons";
import { Magnetic } from "./motion";

export default function ProductView({ p }: { p: Product }) {
  const router = useRouter();
  const { add } = useCart();
  const [size, setSize] = useState<string | null>(p.sizes.length === 1 ? p.sizes[0] : null);
  const [colour, setColour] = useState(p.colours[0].name);
  const [qty, setQty] = useState(1);
  const [active, setActive] = useState(0);
  const [nudge, setNudge] = useState(false);
  const [open, setOpen] = useState<string | null>("details");

  const state = stockState(p, size ?? undefined);
  const left = size ? p.stock[size] ?? 0 : 0;
  const price = priceOf(p);
  const sale = p.salePrice && p.salePrice < p.price;

  useEffect(() => {
    track("view_item", { content_ids: [p.id], content_type: "product", sku: p.sku, value: price, currency: "NGN", content_name: p.title });
  }, [p.id, p.sku, p.title, price]);

  const need = () => {
    if (!size) {
      setNudge(true);
      setTimeout(() => setNudge(false), 900);
      return false;
    }
    return left > 0;
  };

  const enquiry = waLink(
    `Hello ${site.name}, I'm interested in:\n\n${p.title}\nSKU: ${p.sku}\n${size ? `Size: ${size}\n` : ""}Colour: ${colour}\nPrice: ${naira(price)}\n\n${typeof window !== "undefined" ? window.location.href : ""}`
  );

  return (
    <section className="mx-auto max-w-[1600px] px-0 md:px-10 pt-16 md:pt-28">
      <nav aria-label="Breadcrumb" className="px-5 md:px-0 py-4 text-xs text-mute">
        <ol className="flex flex-wrap gap-2">
          <li><Link href="/" className="hover:text-ink">Home</Link> /</li>
          <li><Link href={`/${p.category}`} className="hover:text-ink capitalize">{p.category}</Link> /</li>
          <li aria-current="page" className="text-ink">{p.title}</li>
        </ol>
      </nav>

      <div className="grid gap-8 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
        {/* Gallery */}
        <div>
          {/* mobile swipe */}
          <div className="no-scrollbar flex snap-x snap-mandatory overflow-x-auto lg:hidden" data-lenis-prevent
            onScroll={(e) => setActive(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}>
            {p.images.map((id, i) => (
              <img key={id} src={img(id, 900, 1125)} srcSet={srcSet(id)} sizes="100vw" alt={i === 0 ? p.alt : `${p.title} — view ${i + 1}`} className="aspect-[4/5] w-full shrink-0 snap-center object-cover" />
            ))}
          </div>
          <div className="mt-3 flex justify-center gap-1.5 lg:hidden">
            {p.images.map((_, i) => <span key={i} className={`h-1 rounded-full transition-all ${active === i ? "w-6 bg-ink" : "w-1.5 bg-ink/25"}`} />)}
          </div>
          {/* desktop stacked with zoom */}
          <div className="hidden lg:grid gap-4">
            {p.images.map((id, i) => (
              <motion.div
                key={id}
                initial={{ opacity: 0, clipPath: "inset(12% 0 0 0)" }}
                animate={{ opacity: 1, clipPath: "inset(0% 0 0 0)" }}
                transition={{ duration: 1.3, ease: [0.16, 1, 0.3, 1], delay: 0.5 + i * 0.15 }}
                className="group relative aspect-[4/5] overflow-hidden bg-ivory-2 cursor-zoom-in"
                onMouseMove={(e) => {
                  const r = e.currentTarget.getBoundingClientRect();
                  const im = e.currentTarget.querySelector("img")!;
                  im.style.transformOrigin = `${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`;
                }}
              >
                <img src={img(id, 1400, 1750)} srcSet={srcSet(id)} sizes="60vw" alt={i === 0 ? p.alt : `${p.title} — view ${i + 1}`} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.6]" />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Info */}
        <div className="px-5 md:px-0">
          <div className="lg:sticky lg:top-28">
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.55 }}>
              <div className="flex flex-wrap items-center gap-2">
                {p.isNew && <span className="eyebrow rounded-full bg-lime px-2.5 py-1 !text-[9px]">New</span>}
                {p.collections.map((c) => (
                  <span key={c} className="eyebrow rounded-full border border-line px-2.5 py-1 !text-[9px] text-mute">{collections[c]}</span>
                ))}
              </div>
              <h1 className="display mt-5 text-5xl md:text-7xl leading-[0.92]">{p.title}</h1>
              <div className="mt-5 flex items-baseline gap-3">
                <p className="text-2xl tabular-nums">{naira(price)}</p>
                {sale && <p className="text-mute line-through tabular-nums">{naira(p.price)}</p>}
              </div>
              <p className="mt-1 text-xs text-mute">SKU {p.sku}</p>
              <p className="mt-6 max-w-lg leading-relaxed text-ink-2">{p.description}</p>

              {/* Colour */}
              <fieldset className="mt-8">
                <legend className="eyebrow mb-3">Colour — <span className="normal-case tracking-normal font-normal text-mute">{colour}</span></legend>
                <div className="flex gap-2">
                  {p.colours.map((c) => (
                    <button key={c.name} type="button" aria-pressed={colour === c.name} aria-label={c.name} onClick={() => setColour(c.name)}
                      className={`h-10 w-10 rounded-full border-2 p-0.5 transition-all ${colour === c.name ? "border-ink scale-110" : "border-transparent"}`}>
                      <span className="block h-full w-full rounded-full border border-ink/15" style={{ background: c.hex }} />
                    </button>
                  ))}
                </div>
              </fieldset>

              {/* Size */}
              <motion.fieldset className="mt-7" animate={nudge ? { x: [0, -10, 10, -6, 6, 0] } : {}} transition={{ duration: 0.5 }}>
                <legend className="eyebrow mb-3 flex w-full justify-between">
                  <span>Size {nudge && <span className="normal-case tracking-normal font-normal text-[#B3261E]">— choose a size</span>}</span>
                </legend>
                <div className="flex flex-wrap gap-2">
                  {p.sizes.map((s) => {
                    const n = p.stock[s] ?? 0;
                    return (
                      <button key={s} type="button" disabled={n <= 0} aria-pressed={size === s} onClick={() => { setSize(s); setQty(1); }}
                        className={`relative min-w-14 rounded-full border px-4 py-3 text-sm font-medium transition-all
                          ${size === s ? "border-ink bg-ink text-ivory" : "border-line hover:border-ink"}
                          disabled:cursor-not-allowed disabled:text-ink/30 disabled:hover:border-line`}>
                        {s}
                        {n <= 0 && <span aria-hidden className="absolute inset-0 m-auto h-px w-3/4 -rotate-12 bg-ink/30" />}
                        <span className="sr-only">{n <= 0 ? " — sold out" : n <= p.lowStock ? ` — ${n} left` : ""}</span>
                      </button>
                    );
                  })}
                </div>
                <AnimatePresence mode="wait">
                  {size && (
                    <motion.p key={size + state} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-3 flex items-center gap-2 text-sm">
                      <span className={`h-2 w-2 rounded-full ${state === "in" ? "bg-[#2F9E5B]" : state === "low" ? "bg-[#E0A100]" : "bg-[#B3261E]"}`} />
                      {state === "in" && "In stock — ready to ship or pick up"}
                      {state === "low" && `Only ${left} left in ${size}`}
                      {state === "out" && "Sold out in this size — ask us on WhatsApp"}
                    </motion.p>
                  )}
                </AnimatePresence>
              </motion.fieldset>

              {/* Qty + actions */}
              <div className="mt-8 flex flex-wrap items-stretch gap-3">
                <div className="flex items-center rounded-full border border-line">
                  <button aria-label="Decrease quantity" className="px-4 py-4" onClick={() => setQty((q) => Math.max(1, q - 1))}><MinusIcon className="w-3 h-3" /></button>
                  <span className="w-6 text-center tabular-nums" aria-live="polite">{qty}</span>
                  <button aria-label="Increase quantity" className="px-4 py-4" onClick={() => setQty((q) => Math.min(Math.max(1, left), q + 1))}><PlusIcon className="w-3 h-3" /></button>
                </div>
                <button
                  onClick={() => need() && add({ id: p.id, size: size!, colour, qty })}
                  disabled={!!size && left <= 0}
                  className="group relative flex-1 overflow-hidden rounded-full bg-ink px-8 py-4 text-sm font-semibold text-ivory disabled:opacity-40"
                >
                  <span className="absolute inset-0 translate-y-full bg-lime transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-y-0" />
                  <span className="relative transition-colors duration-500 group-hover:text-ink">Add to bag — {naira(price * qty)}</span>
                </button>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-3">
                <button
                  onClick={() => { if (need()) { add({ id: p.id, size: size!, colour, qty }, { silent: true }); router.push("/checkout"); } }}
                  disabled={!!size && left <= 0}
                  className="flex items-center justify-center gap-2 rounded-full bg-lime px-5 py-4 text-sm font-semibold text-ink hover:bg-lime-deep transition-colors disabled:opacity-40"
                >
                  Buy now <ArrowIcon />
                </button>
                <a
                  href={enquiry}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => track("whatsapp_click", { placement: "product", content_ids: [p.id], sku: p.sku, size, colour })}
                  className="flex items-center justify-center gap-2 rounded-full border border-ink px-5 py-4 text-sm font-medium hover:bg-ink hover:text-ivory transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4" /> Ask on WhatsApp
                </a>
              </div>

              {/* Accordions */}
              <div className="mt-10 divide-y divide-line border-y border-line">
                {[
                  { id: "details", t: "Details", b: <ul className="list-disc pl-5 space-y-1">{p.details.map((d) => <li key={d}>{d}</li>)}</ul> },
                  {
                    id: "delivery", t: "Delivery & pickup",
                    b: (
                      <div className="space-y-2">
                        {site.delivery.map((d) => <p key={d.id} className="flex justify-between gap-4"><span>{d.label} · {d.eta}</span><span className="tabular-nums">{naira(d.fee)}</span></p>)}
                        <p className="flex justify-between gap-4"><span>{site.pickup}</span><span>Free</span></p>
                      </div>
                    ),
                  },
                  { id: "help", t: "Need help with fit?", b: <p>Message us on WhatsApp with your usual size and height — we&apos;ll tell you honestly how it fits.</p> },
                ].map((a) => (
                  <div key={a.id}>
                    <button className="flex w-full items-center justify-between py-5 text-left text-sm font-medium" aria-expanded={open === a.id} onClick={() => setOpen(open === a.id ? null : a.id)}>
                      {a.t}
                      <PlusIcon className={`w-4 h-4 transition-transform duration-500 ${open === a.id ? "rotate-45" : ""}`} />
                    </button>
                    <AnimatePresence initial={false}>
                      {open === a.id && (
                        <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }} className="overflow-hidden">
                          <div className="pb-6 text-sm leading-relaxed text-ink-2">{a.b}</div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Sticky mobile buy bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-ivory/95 p-3 backdrop-blur lg:hidden">
        <div className="flex gap-2">
          <button onClick={() => need() && add({ id: p.id, size: size!, colour, qty })} className="flex-1 rounded-full bg-ink py-3.5 text-sm font-semibold text-ivory">
            {size ? `Add ${size} — ${naira(price * qty)}` : "Select a size"}
          </button>
          <Magnetic>
            <a href={enquiry} target="_blank" rel="noopener noreferrer" aria-label="Ask on WhatsApp" className="grid h-full w-12 place-items-center rounded-full bg-lime">
              <WhatsAppIcon className="w-5 h-5" />
            </a>
          </Magnetic>
        </div>
      </div>
    </section>
  );
}
