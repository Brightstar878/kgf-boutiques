import Link from "next/link";
import { site, waLink } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink text-ivory">
      <div className="mx-auto max-w-[1600px] px-5 md:px-10 pt-20 md:pt-28">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="display text-5xl md:text-6xl leading-[0.95]">
              Dress for the room <em className="text-lime">you&apos;re walking into.</em>
            </p>
            <a
              href={waLink(`Hello ${site.name}! I'd like to know what's new.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-3 rounded-full bg-lime px-6 py-3.5 text-sm font-semibold text-ink hover:bg-ivory transition-colors"
            >
              Chat on WhatsApp
            </a>
          </div>
          <div className="md:col-span-2 md:col-start-7">
            <p className="eyebrow text-ivory/50 mb-4">Shop</p>
            <ul className="space-y-2.5 text-sm">
              {[["Shop All", "/shop"], ["Women", "/women"], ["Men", "/men"], ["Accessories", "/accessories"], ["New Arrivals", "/new-arrivals"]].map(([l, h]) => (
                <li key={h}><Link href={h} className="hover:text-lime transition-colors">{l}</Link></li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-2">
            <p className="eyebrow text-ivory/50 mb-4">Boutique</p>
            <ul className="space-y-2.5 text-sm">
              {[["About", "/about"], ["Visit the store", "/location"], ["Contact", "/contact"], ["Your bag", "/cart"]].map(([l, h]) => (
                <li key={h}><Link href={h} className="hover:text-lime transition-colors">{l}</Link></li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-3">
            <p className="eyebrow text-ivory/50 mb-4">Find us</p>
            <p className="text-sm leading-relaxed">{site.locationLine}</p>
            <ul className="mt-4 space-y-1 text-sm text-ivory/70">
              {site.hours.map((h) => (
                <li key={h.d} className="flex justify-between gap-4"><span>{h.d}</span><span>{h.t}</span></li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-20 flex flex-col gap-3 border-t border-ivory/15 py-6 text-xs text-ivory/50 md:flex-row md:justify-between">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <p>Prices in Nigerian Naira (₦) · Secure checkout</p>
        </div>
      </div>
      <p aria-hidden className="display pointer-events-none select-none whitespace-nowrap text-center text-[26vw] leading-[0.75] text-ivory/[0.06] -mb-[3vw]">
        KGF
      </p>
    </footer>
  );
}
