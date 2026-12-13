"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useEffect } from "react";
import { useCart } from "@/lib/cart";
import { img } from "@/lib/products";
import { naira } from "@/lib/site";
import { ArrowIcon, CloseIcon, MinusIcon, PlusIcon } from "./Icons";

export default function CartDrawer() {
  const { open, setOpen, items, subtotal, setQty, remove, count } = useCart();

  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [setOpen]);

  useEffect(() => {
    document.documentElement.classList.toggle("lenis-stopped", open);
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="fixed inset-0 z-[70] bg-ink/50 backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Shopping bag"
            className="fixed right-0 top-0 z-[71] flex h-dvh w-full max-w-md flex-col bg-ivory"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="flex items-center justify-between border-b border-line px-6 py-5">
              <p className="display text-3xl">Your bag <sup className="font-sans text-xs align-super">{count}</sup></p>
              <button aria-label="Close bag" onClick={() => setOpen(false)} className="p-2 -mr-2"><CloseIcon /></button>
            </div>

            {items.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-5 px-8 text-center">
                <p className="display text-4xl">Nothing here yet.</p>
                <p className="text-mute text-sm">Start with what&apos;s new this week.</p>
                <Link href="/new-arrivals" onClick={() => setOpen(false)} className="rounded-full bg-ink px-6 py-3 text-sm text-ivory">
                  Shop new arrivals
                </Link>
              </div>
            ) : (
              <>
                <ul className="flex-1 overflow-y-auto divide-y divide-line px-6" data-lenis-prevent>
                  {items.map((it, i) => (
                    <motion.li
                      layout
                      key={`${it.id}-${it.size}-${it.colour}`}
                      initial={{ opacity: 0, x: 30 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 }}
                      className="flex gap-4 py-5"
                    >
                      <Link href={`/product/${it.product.slug}`} onClick={() => setOpen(false)} className="shrink-0">
                        <img src={img(it.product.images[0], 200, 260)} alt={it.product.alt} className="h-[104px] w-20 object-cover bg-ivory-2" />
                      </Link>
                      <div className="flex flex-1 flex-col">
                        <div className="flex justify-between gap-3">
                          <p className="font-medium leading-tight">{it.product.title}</p>
                          <p className="text-sm tabular-nums">{naira(it.total)}</p>
                        </div>
                        <p className="mt-1 text-xs text-mute">{it.size} · {it.colour} · {it.product.sku}</p>
                        <div className="mt-auto flex items-center justify-between">
                          <div className="flex items-center rounded-full border border-line">
                            <button aria-label="Decrease quantity" className="p-2" onClick={() => setQty(i, it.qty - 1)}><MinusIcon className="w-3 h-3" /></button>
                            <span className="w-6 text-center text-sm tabular-nums" aria-live="polite">{it.qty}</span>
                            <button aria-label="Increase quantity" className="p-2" onClick={() => setQty(i, it.qty + 1)}><PlusIcon className="w-3 h-3" /></button>
                          </div>
                          <button className="text-xs underline underline-offset-4 text-mute hover:text-ink" onClick={() => remove(i)}>Remove</button>
                        </div>
                      </div>
                    </motion.li>
                  ))}
                </ul>
                <div className="border-t border-line px-6 py-6 space-y-4">
                  <div className="flex justify-between text-sm">
                    <span>Subtotal</span>
                    <span className="tabular-nums font-medium">{naira(subtotal)}</span>
                  </div>
                  <p className="text-xs text-mute">Delivery or free store pickup is chosen at checkout.</p>
                  <Link
                    href="/checkout"
                    onClick={() => setOpen(false)}
                    className="group flex w-full items-center justify-between rounded-full bg-lime px-6 py-4 font-medium text-ink transition-colors hover:bg-ink hover:text-lime"
                  >
                    Checkout
                    <ArrowIcon className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                  <Link href="/cart" onClick={() => setOpen(false)} className="block text-center text-sm underline underline-offset-4">
                    View full bag
                  </Link>
                </div>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
