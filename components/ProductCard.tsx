"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { useState } from "react";
import { img, srcSet, priceOf, stockState, type Product } from "@/lib/products";
import { naira } from "@/lib/site";
import { useCart } from "@/lib/cart";
import { PlusIcon } from "./Icons";

export default function ProductCard({ p, index = 0, priority = false }: { p: Product; index?: number; priority?: boolean }) {
  const { add } = useCart();
  const [quick, setQuick] = useState(false);
  const state = stockState(p);
  const sale = p.salePrice && p.salePrice < p.price;

  return (
    <motion.article
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-5% 0px" }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: (index % 4) * 0.08 }}
      className="group relative"
      onMouseLeave={() => setQuick(false)}
    >
      <Link href={`/product/${p.slug}`} className="block" aria-label={`${p.title}, ${naira(priceOf(p))}`}>
        <div className="relative aspect-[4/5] overflow-hidden bg-ivory-2">
          <img
            src={img(p.images[0], 900, 1125)}
            srcSet={srcSet(p.images[0])}
            sizes="(min-width:1024px) 25vw, 50vw"
            alt={p.alt}
            loading={priority ? "eager" : "lazy"}
            className="absolute inset-0 h-full w-full object-cover transition-all duration-[1.2s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.06] group-hover:opacity-0"
          />
          {p.images[1] && (
            <img
              src={img(p.images[1], 900, 1125)}
              srcSet={srcSet(p.images[1])}
              sizes="(min-width:1024px) 25vw, 50vw"
              alt=""
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover opacity-0 scale-[1.08] transition-all duration-[1.2s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:opacity-100 group-hover:scale-100"
            />
          )}
          <div className="absolute left-3 top-3 flex flex-col items-start gap-1.5">
            {p.isNew && <span className="eyebrow rounded-full bg-lime px-2.5 py-1 !text-[9px]">New</span>}
            {sale && <span className="eyebrow rounded-full bg-ink px-2.5 py-1 !text-[9px] text-lime">Sale</span>}
            {state === "low" && <span className="eyebrow rounded-full bg-ivory px-2.5 py-1 !text-[9px]">Few left</span>}
            {state === "out" && <span className="eyebrow rounded-full bg-ivory/90 px-2.5 py-1 !text-[9px] text-mute">Sold out</span>}
          </div>
        </div>
      </Link>

      {/* Quick add — sizes slide up on hover (desktop) */}
      {state !== "out" && (
        <div className="absolute inset-x-3 bottom-[4.25rem] hidden md:block">
          <div className="translate-y-3 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
            {!quick ? (
              <button
                onClick={() => (p.sizes.length === 1 ? add({ id: p.id, size: p.sizes[0], colour: p.colours[0].name, qty: 1 }) : setQuick(true))}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-ivory/95 py-3 text-xs font-semibold backdrop-blur hover:bg-lime transition-colors"
              >
                <PlusIcon className="w-3 h-3" /> Quick add
              </button>
            ) : (
              <div className="flex flex-wrap justify-center gap-1 rounded-2xl bg-ivory/95 p-2 backdrop-blur">
                {p.sizes.map((s) => (
                  <button
                    key={s}
                    disabled={(p.stock[s] ?? 0) <= 0}
                    onClick={() => { add({ id: p.id, size: s, colour: p.colours[0].name, qty: 1 }); setQuick(false); }}
                    className="min-w-10 rounded-full px-3 py-2 text-xs font-medium hover:bg-lime disabled:text-ink/25 disabled:line-through disabled:hover:bg-transparent"
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      <div className="mt-3 flex items-start justify-between gap-3">
        <div>
          <h3 className="text-[15px] font-medium leading-snug">
            <Link href={`/product/${p.slug}`}>{p.title}</Link>
          </h3>
          <div className="mt-1.5 flex gap-1">
            {p.colours.map((c) => (
              <span key={c.name} title={c.name} className="h-2.5 w-2.5 rounded-full border border-ink/15" style={{ background: c.hex }} />
            ))}
          </div>
        </div>
        <p className="text-[15px] tabular-nums whitespace-nowrap">
          {sale && <span className="mr-2 text-mute line-through text-xs">{naira(p.price)}</span>}
          {naira(priceOf(p))}
        </p>
      </div>
    </motion.article>
  );
}
