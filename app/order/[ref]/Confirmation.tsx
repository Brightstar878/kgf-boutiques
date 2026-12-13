"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { getOrder, type Order } from "@/lib/orders";
import { img } from "@/lib/products";
import { naira, site, waLink } from "@/lib/site";
import { WhatsAppIcon } from "@/components/Icons";
import { track } from "@/lib/track";

export default function Confirmation({ ref_ }: { ref_: string }) {
  const [o, setO] = useState<Order | null | undefined>(undefined);
  useEffect(() => setO(getOrder(ref_)), [ref_]);

  if (o === undefined) return <div className="min-h-[70vh]" />;
  if (!o) {
    return (
      <section className="mx-auto max-w-2xl px-5 pt-40 pb-32 text-center">
        <p className="eyebrow text-mute">Order {ref_}</p>
        <h1 className="display mt-4 text-5xl">We couldn&apos;t find that order on this device.</h1>
        <p className="mt-4 text-mute">Message us with your order reference and we&apos;ll check it for you.</p>
        <a href={waLink(`Hello ${site.name}, I'm checking on order ${ref_}.`)} className="mt-8 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm text-ivory"><WhatsAppIcon className="w-4 h-4" /> Ask on WhatsApp</a>
      </section>
    );
  }

  const paid = o.payment.status === "paid";
  const wa = waLink(
    `Hello ${site.name}, I just placed order ${o.ref}.\n\n${o.items.map((i) => `• ${i.title} (${i.sku}) — ${i.size}, ${i.colour} × ${i.qty}`).join("\n")}\n\nTotal: ${naira(o.total)}\n${o.fulfilment.method === "pickup" ? "Store pickup" : `Delivery to: ${o.fulfilment.address}`}\n${paid ? "Payment: completed online" : "Please send payment details."}`
  );

  const steps = ["Order placed", paid ? "Payment confirmed" : "Awaiting payment", o.fulfilment.method === "pickup" ? "Ready for pickup" : "Out for delivery", "Completed"];
  const at = paid ? 1 : 0;

  return (
    <section className="mx-auto max-w-[1200px] px-5 md:px-10 pt-28 md:pt-36 pb-28">
      <div className="relative overflow-hidden rounded-[32px] bg-ink p-8 md:p-14 text-ivory">
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 200, damping: 14, delay: 0.6 }}
          className="grid h-20 w-20 place-items-center rounded-full bg-lime text-ink">
          <svg viewBox="0 0 24 24" className="h-9 w-9" fill="none" stroke="currentColor" strokeWidth={2.2}>
            <motion.path d="M5 12.5l4.5 4.5L19 7.5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.9, duration: 0.6 }} />
          </svg>
        </motion.div>
        <p className="eyebrow mt-8 text-lime">Order {o.ref}</p>
        <h1 className="display mt-3 text-5xl md:text-8xl leading-[0.9]">Thank you, {o.customer.name.split(" ")[0]}.</h1>
        <p className="mt-5 max-w-xl text-ivory/70">
          {paid
            ? "Your payment is confirmed. We're preparing your order and will message you on WhatsApp with updates."
            : "Your order is in. Tap below to send it to us on WhatsApp — we'll confirm availability and share payment details."}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={wa} target="_blank" rel="noopener noreferrer" onClick={() => track("whatsapp_click", { placement: "confirmation", order_ref: o.ref })}
            className="inline-flex items-center gap-2 rounded-full bg-lime px-6 py-4 text-sm font-semibold text-ink hover:bg-ivory transition-colors">
            <WhatsAppIcon className="w-4 h-4" /> {paid ? "Message us about this order" : "Send order on WhatsApp"}
          </a>
          <Link href="/shop" className="inline-flex items-center rounded-full border border-ivory/30 px-6 py-4 text-sm hover:bg-ivory hover:text-ink transition-colors">Continue shopping</Link>
        </div>

        <ol className="mt-14 grid gap-4 md:grid-cols-4">
          {steps.map((s, i) => (
            <motion.li key={s} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1 + i * 0.12 }}>
              <div className="h-1 rounded-full bg-ivory/15 overflow-hidden">
                <motion.div className="h-full bg-lime" initial={{ width: 0 }} animate={{ width: i <= at ? "100%" : "0%" }} transition={{ delay: 1.3 + i * 0.2, duration: 0.8 }} />
              </div>
              <p className={`mt-3 text-sm ${i <= at ? "text-ivory" : "text-ivory/40"}`}>{s}</p>
            </motion.li>
          ))}
        </ol>
      </div>

      <div className="mt-10 grid gap-10 md:grid-cols-[1fr_340px]">
        <ul className="divide-y divide-line border-y border-line">
          {o.items.map((i) => (
            <li key={`${i.id}-${i.size}`} className="flex gap-4 py-5">
              <img src={img(i.image, 160, 200)} alt="" className="h-24 w-20 object-cover" />
              <div className="flex-1"><p className="font-medium">{i.title}</p><p className="text-sm text-mute">{i.size} · {i.colour} · × {i.qty}</p></div>
              <p className="tabular-nums">{naira(i.unit * i.qty)}</p>
            </li>
          ))}
        </ul>
        <dl className="space-y-3 text-sm">
          <div className="flex justify-between"><dt className="text-mute">Subtotal</dt><dd>{naira(o.subtotal)}</dd></div>
          <div className="flex justify-between"><dt className="text-mute">{o.fulfilment.method === "pickup" ? "Pickup" : "Delivery"}</dt><dd>{o.delivery ? naira(o.delivery) : "Free"}</dd></div>
          <div className="flex justify-between border-t border-line pt-3 text-lg"><dt>Total</dt><dd>{naira(o.total)}</dd></div>
          <div className="pt-4 text-mute">
            <p className="text-ink font-medium">{o.fulfilment.method === "pickup" ? "Store pickup" : "Delivery address"}</p>
            <p className="mt-1">{o.fulfilment.method === "pickup" ? site.locationLine : o.fulfilment.address}</p>
          </div>
        </dl>
      </div>
    </section>
  );
}
