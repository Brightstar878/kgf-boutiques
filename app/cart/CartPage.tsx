"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useCart } from "@/lib/cart";
import { img, products } from "@/lib/products";
import { naira } from "@/lib/site";
import ProductCard from "@/components/ProductCard";
import { ArrowIcon, MinusIcon, PlusIcon } from "@/components/Icons";

export default function CartPage() {
  const { items, subtotal, setQty, remove, count } = useCart();
  const suggest = products.filter((p) => p.featured && !items.some((i) => i.id === p.id)).slice(0, 4);
  return (
    <section className="mx-auto max-w-[1400px] px-5 md:px-10 pt-28 md:pt-36 pb-24">
      <h1 className="display text-6xl md:text-8xl">Your bag <sup className="font-sans text-base align-super text-mute">{count}</sup></h1>
      {items.length === 0 ? (
        <div className="mt-16 rounded-3xl bg-ivory-2 p-12 text-center">
          <p className="display text-4xl">Your bag is empty.</p>
          <Link href="/shop" className="mt-6 inline-flex rounded-full bg-ink px-6 py-3 text-sm text-ivory">Start shopping</Link>
        </div>
      ) : (
        <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_380px]">
          <ul className="divide-y divide-line border-y border-line">
            <AnimatePresence>
              {items.map((it, i) => (
                <motion.li key={`${it.id}-${it.size}-${it.colour}`} layout exit={{ opacity: 0, x: -40 }} className="flex gap-5 py-6">
                  <Link href={`/product/${it.product.slug}`}><img src={img(it.product.images[0], 300, 375)} alt={it.product.alt} className="h-36 w-28 object-cover md:h-44 md:w-36" /></Link>
                  <div className="flex flex-1 flex-col">
                    <div className="flex justify-between gap-4">
                      <div>
                        <Link href={`/product/${it.product.slug}`} className="display text-2xl md:text-3xl">{it.product.title}</Link>
                        <p className="mt-1 text-sm text-mute">{it.size} · {it.colour} · SKU {it.product.sku}</p>
                      </div>
                      <p className="tabular-nums">{naira(it.total)}</p>
                    </div>
                    <div className="mt-auto flex items-center justify-between">
                      <div className="flex items-center rounded-full border border-line">
                        <button aria-label="Decrease quantity" className="p-3" onClick={() => setQty(i, it.qty - 1)}><MinusIcon className="w-3 h-3" /></button>
                        <span className="w-6 text-center tabular-nums">{it.qty}</span>
                        <button aria-label="Increase quantity" className="p-3" onClick={() => setQty(i, it.qty + 1)}><PlusIcon className="w-3 h-3" /></button>
                      </div>
                      <button onClick={() => remove(i)} className="text-sm underline underline-offset-4 text-mute hover:text-ink">Remove</button>
                    </div>
                  </div>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
          <aside className="h-fit rounded-3xl bg-ink p-8 text-ivory lg:sticky lg:top-28">
            <div className="flex justify-between text-sm"><span className="text-ivory/60">Subtotal</span><span className="tabular-nums">{naira(subtotal)}</span></div>
            <p className="mt-2 text-xs text-ivory/50">Delivery fee or free pickup is chosen at checkout.</p>
            <Link href="/checkout" className="group mt-6 flex items-center justify-between rounded-full bg-lime px-6 py-4 font-semibold text-ink hover:bg-ivory transition-colors">
              Checkout <ArrowIcon className="transition-transform group-hover:translate-x-1" />
            </Link>
            <Link href="/shop" className="mt-4 block text-center text-sm text-ivory/70 underline underline-offset-4">Continue shopping</Link>
          </aside>
        </div>
      )}
      {suggest.length > 0 && (
        <div className="mt-28">
          <h2 className="display text-5xl mb-10">Complete the look</h2>
          <div className="grid grid-cols-2 gap-x-3 gap-y-10 md:grid-cols-4 md:gap-x-5">{suggest.map((p, i) => <ProductCard key={p.id} p={p} index={i} />)}</div>
        </div>
      )}
    </section>
  );
}
