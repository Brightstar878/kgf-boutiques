"use client";

import Link from "next/link";
import { motion, useScroll, useTransform, useSpring, type MotionValue } from "motion/react";
import { useRef } from "react";
import { LazyVideo, Magnetic, SplitText, Reveal } from "./motion";
import ProductCard from "./ProductCard";
import { ArrowIcon, WhatsAppIcon } from "./Icons";
import { img, srcSet, type Product, priceOf } from "@/lib/products";
import { naira, site, waLink } from "@/lib/site";
import { track } from "@/lib/track";

const V = {
  hero: "https://videos.pexels.com/video-files/5337306/5337306-hd_1920_1080_25fps.mp4",
  heroMobile: "https://videos.pexels.com/video-files/20738569/20738569-hd_720_1280_30fps.mp4",
  women: "https://videos.pexels.com/video-files/20738569/20738569-hd_720_1280_30fps.mp4",
  men: "https://videos.pexels.com/video-files/10160474/10160474-hd_720_1366_25fps.mp4",
  editorial: "https://videos.pexels.com/video-files/7626403/7626403-hd_1920_1080_25fps.mp4",
  look: "https://videos.pexels.com/video-files/38393667/16303017_720_1280_30fps.mp4",
  look2: "https://videos.pexels.com/video-files/9690685/9690685-hd_720_1280_30fps.mp4",
  vase: "https://videos.pexels.com/video-files/9541123/9541123-hd_2048_1080_25fps.mp4",
};

/* ───────────────── HERO: video that folds into a framed card on scroll ───────────────── */
export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const p = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });
  const inset = useTransform(p, [0, 0.6], [0, 6]);
  const radius = useTransform(p, [0, 0.6], [0, 28]);
  const clip = useTransform([inset, radius] as MotionValue<number>[], ([i, r]) => `inset(${i}% ${i}% ${i}% ${i}% round ${r}px)`);
  const vScale = useTransform(p, [0, 1], [1.15, 1]);
  const leftX = useTransform(p, [0, 0.7], ["0%", "-30%"]);
  const rightX = useTransform(p, [0, 0.7], ["0%", "30%"]);
  const fade = useTransform(p, [0, 0.35], [1, 0]);

  return (
    <section ref={ref} className="relative h-[170vh] bg-ivory" aria-label="Introduction">
      <div className="sticky top-0 h-dvh overflow-hidden">
        <motion.div style={{ clipPath: clip }} className="absolute inset-0 grain bg-ink">
          <motion.div style={{ scale: vScale }} className="absolute inset-0">
            <LazyVideo eager src={V.heroMobile} poster={img("photo-1709810529099-0ce6102692df", 800, 1400)} className="h-full w-full object-cover md:hidden" />
            <LazyVideo eager src={V.hero} poster={img("photo-1764593188189-71d5b94870d4", 1600, 900)} className="hidden h-full w-full object-cover md:block" />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-b from-ink/50 via-ink/10 to-ink/70" />
        </motion.div>

        <div className="relative z-10 flex h-full flex-col justify-end px-5 pb-10 md:px-10 md:pb-14 text-ivory">
          <motion.p
            style={{ opacity: fade }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.3, duration: 1 }}
            className="eyebrow mb-6 flex items-center gap-3"
          >
            <span className="inline-block h-2 w-2 rounded-full bg-lime animate-pulse" /> New season now in store · Owerri
          </motion.p>

          <h1 className="display text-[30vw] md:text-[21vw] leading-[0.78] tracking-[-0.04em] flex overflow-hidden" aria-label="KGF Boutiques">
            <motion.span style={{ x: leftX }} className="inline-block">
              <motion.span className="inline-block" initial={{ y: "105%" }} animate={{ y: 0 }} transition={{ duration: 1.3, ease: [0.16, 1, 0.3, 1], delay: 0.55 }}>
                KG
              </motion.span>
            </motion.span>
            <motion.span style={{ x: rightX }} className="inline-block">
              <motion.span className="inline-block italic text-lime" initial={{ y: "105%" }} animate={{ y: 0 }} transition={{ duration: 1.3, ease: [0.16, 1, 0.3, 1], delay: 0.7 }}>
                F
              </motion.span>
            </motion.span>
          </h1>

          <motion.div style={{ opacity: fade }} className="mt-6 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SplitText
              as="p"
              immediate
              delay={1.1}
              stagger={0.03}
              text="Boutique fashion for women and men, styled in Owerri and delivered to your door."
              className="max-w-md text-lg md:text-xl leading-snug text-ivory/90"
            />
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.5, duration: 0.9 }}
              className="flex flex-wrap gap-3"
            >
              <Magnetic>
                <Link href="/shop" className="group inline-flex items-center gap-3 rounded-full bg-lime px-7 py-4 text-sm font-semibold text-ink">
                  Shop the collection <ArrowIcon className="transition-transform group-hover:translate-x-1" />
                </Link>
              </Magnetic>
              <Magnetic>
                <a
                  href={waLink(`Hello ${site.name}! I'd like to see what's new.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => track("whatsapp_click", { placement: "hero" })}
                  className="inline-flex items-center gap-2 rounded-full border border-ivory/50 px-6 py-4 text-sm font-medium backdrop-blur-sm hover:bg-ivory hover:text-ink transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4" /> Order on WhatsApp
                </a>
              </Magnetic>
            </motion.div>
          </motion.div>
        </div>

        <motion.div style={{ opacity: fade }} className="absolute right-5 top-1/2 hidden -translate-y-1/2 md:block z-10">
          <p className="eyebrow text-ivory [writing-mode:vertical-rl] rotate-180">Scroll to explore</p>
        </motion.div>
      </div>
    </section>
  );
}

/* ───────────────── Scroll-scrubbed manifesto ───────────────── */
export function Manifesto() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });
  const text =
    "KGF is a boutique for people who get dressed on purpose. Every piece is chosen in Owerri, for the way we actually live — the office, the owambe, the Sunday lunch and everything in between.";
  const words = text.split(" ");
  return (
    <section className="mx-auto max-w-[1400px] px-5 md:px-10 py-28 md:py-44">
      <p className="eyebrow mb-10 flex items-center gap-3"><span className="h-px w-10 bg-ink" /> The boutique</p>
      <div ref={ref}>
        <p className="display text-[9.5vw] md:text-[5.2vw] leading-[1.02]">
          {words.map((w, i) => (
            <Word key={i} p={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} accent={w.startsWith("Owerri") || w.startsWith("purpose")}>
              {w}
            </Word>
          ))}
        </p>
      </div>
    </section>
  );
}
function Word({ children, p, range, accent }: { children: string; p: MotionValue<number>; range: [number, number]; accent?: boolean }) {
  const o = useTransform(p, range, [0.12, 1]);
  return (
    <motion.span style={{ opacity: o }} className={`inline-block mr-[0.22em] ${accent ? "italic" : ""}`}>
      {accent ? <span className="relative">{children}<span className="absolute inset-x-0 bottom-[0.08em] -z-10 h-[0.32em] bg-lime" /></span> : children}
    </motion.span>
  );
}

/* ───────────────── Category triptych ───────────────── */
export function Categories() {
  const tiles = [
    { href: "/women", title: "Women", count: "Dresses · Tailoring · Weekend", video: V.women, poster: "photo-1709810529099-0ce6102692df" },
    { href: "/men", title: "Men", count: "Shirts · Suits · Layers", video: V.men, poster: "photo-1617244145995-f79f45448c5c" },
    { href: "/accessories", title: "Accessories", count: "Watches · Jewellery · Bags", image: "photo-1606760227091-3dd870d97f1d" },
  ];
  return (
    <section className="px-3 md:px-5 pb-24 md:pb-36">
      <div className="grid gap-3 md:grid-cols-3">
        {tiles.map((t, i) => (
          <Reveal key={t.href} delay={i * 0.12} y={80}>
            <Link href={t.href} className="group relative block aspect-[3/4] md:aspect-[3/4.6] overflow-hidden bg-ink text-ivory">
              {t.video ? (
                <LazyVideo src={t.video} poster={img(t.poster!, 900, 1300)} className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.6s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-105" />
              ) : (
                <img src={img(t.image!, 900, 1300)} srcSet={srcSet(t.image!, 1.45)} sizes="(min-width:768px) 33vw, 100vw" alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.6s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-105" />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/0 to-ink/20 transition-opacity duration-700 group-hover:opacity-90" />
              <span className="eyebrow absolute left-5 top-5">0{i + 1}</span>
              <div className="absolute inset-x-5 bottom-5 flex items-end justify-between">
                <div>
                  <p className="display text-6xl md:text-7xl">{t.title}</p>
                  <p className="mt-2 text-sm text-ivory/70">{t.count}</p>
                </div>
                <span className="grid h-14 w-14 place-items-center rounded-full bg-lime text-ink transition-transform duration-700 group-hover:-rotate-45 group-hover:scale-110">
                  <ArrowIcon />
                </span>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ───────────────── New arrivals: pinned horizontal scroll ───────────────── */
export function NewArrivalsRail({ items }: { items: Product[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], ["0%", `-${Math.max(0, items.length * 25 - 55)}%`]);
  const bar = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <>
      {/* desktop: pinned */}
      <section ref={ref} className="relative hidden md:block bg-ink text-ivory" style={{ height: `${120 + items.length * 18}vh` }} aria-label="New arrivals">
        <div className="sticky top-0 flex h-dvh flex-col justify-center overflow-hidden">
          <div className="flex items-end justify-between px-10 mb-10">
            <div>
              <p className="eyebrow text-lime mb-4">Just landed</p>
              <h2 className="display text-[7vw] leading-[0.85]">New <em>arrivals</em></h2>
            </div>
            <Link href="/new-arrivals" className="group flex items-center gap-3 text-sm">
              View all {items.length} <span className="grid h-11 w-11 place-items-center rounded-full border border-ivory/30 transition-colors group-hover:bg-lime group-hover:text-ink group-hover:border-lime"><ArrowIcon /></span>
            </Link>
          </div>
          <motion.div style={{ x }} className="flex gap-6 pl-10 will-change-transform">
            {items.map((p, i) => (
              <Link key={p.id} href={`/product/${p.slug}`} className="group w-[24vw] shrink-0">
                <div className="relative aspect-[4/5] overflow-hidden bg-ink-2">
                  <img src={img(p.images[0], 800, 1000)} alt={p.alt} loading="lazy" className="h-full w-full object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-110" />
                  <span className="display absolute left-4 top-3 text-5xl text-lime/90">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <div className="mt-4 flex justify-between gap-3 text-sm">
                  <span>{p.title}</span>
                  <span className="tabular-nums text-ivory/70">{naira(priceOf(p))}</span>
                </div>
              </Link>
            ))}
          </motion.div>
          <div className="mx-10 mt-10 h-px bg-ivory/15">
            <motion.div style={{ width: bar }} className="h-px bg-lime" />
          </div>
        </div>
      </section>

      {/* mobile: swipe */}
      <section className="md:hidden bg-ink text-ivory py-16" aria-label="New arrivals">
        <div className="px-5 mb-8 flex items-end justify-between">
          <h2 className="display text-6xl leading-[0.85]">New <em>arrivals</em></h2>
          <Link href="/new-arrivals" className="text-sm underline underline-offset-4">View all</Link>
        </div>
        <div className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto px-5" data-lenis-prevent>
          {items.map((p) => (
            <Link key={p.id} href={`/product/${p.slug}`} className="w-[72vw] shrink-0 snap-start">
              <img src={img(p.images[0], 700, 875)} alt={p.alt} loading="lazy" className="aspect-[4/5] w-full object-cover" />
              <div className="mt-3 flex justify-between text-sm"><span>{p.title}</span><span className="text-ivory/70">{naira(priceOf(p))}</span></div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}

/* ───────────────── Editorial video band with parallax copy ───────────────── */
export function EditorialBand() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);
  const ty = useTransform(scrollYProgress, [0, 1], [120, -120]);
  return (
    <section ref={ref} className="relative h-[90vh] md:h-[120vh] overflow-hidden bg-ink text-ivory">
      <motion.div style={{ y }} className="absolute -inset-y-[12%] inset-x-0">
        <LazyVideo src={V.editorial} poster={img("photo-1768212565426-58b089b6386d", 1600, 900)} className="h-full w-full object-cover" />
      </motion.div>
      <div className="absolute inset-0 bg-ink/35" />
      <motion.div style={{ y: ty }} className="relative z-10 flex h-full flex-col items-center justify-center text-center px-5">
        <p className="eyebrow text-lime mb-6">The Owerri Edit</p>
        <SplitText text="Made for here." className="display text-[16vw] md:text-[11vw] leading-[0.85]" />
        <SplitText text="Worn everywhere." className="display italic text-[16vw] md:text-[11vw] leading-[0.85] text-lime" delay={0.2} />
        <Reveal delay={0.4}>
          <Link href="/shop" className="mt-10 inline-flex items-center gap-3 rounded-full bg-ivory px-7 py-4 text-sm font-semibold text-ink hover:bg-lime transition-colors">
            Explore the edit <ArrowIcon />
          </Link>
        </Reveal>
      </motion.div>
    </section>
  );
}

/* ───────────────── Featured grid ───────────────── */
export function Featured({ items }: { items: Product[] }) {
  return (
    <section className="mx-auto max-w-[1600px] px-5 md:px-10 py-24 md:py-36">
      <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="eyebrow mb-4 flex items-center gap-3"><span className="h-px w-10 bg-ink" /> Selected pieces</p>
          <SplitText text="The ones everyone asks about." className="display text-5xl md:text-7xl max-w-3xl leading-[0.95]" />
        </div>
        <Link href="/shop" className="group inline-flex items-center gap-3 text-sm font-medium">
          Shop all pieces <span className="grid h-11 w-11 place-items-center rounded-full bg-ink text-ivory transition-colors group-hover:bg-lime group-hover:text-ink"><ArrowIcon /></span>
        </Link>
      </div>
      <div className="grid grid-cols-2 gap-x-3 gap-y-10 md:grid-cols-4 md:gap-x-5 md:gap-y-14">
        {items.map((p, i) => <ProductCard key={p.id} p={p} index={i} />)}
      </div>
    </section>
  );
}

/* ───────────────── Lookbook collage with layered parallax ───────────────── */
export function Lookbook() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const a = useTransform(scrollYProgress, [0, 1], [160, -160]);
  const b = useTransform(scrollYProgress, [0, 1], [60, -260]);
  const c = useTransform(scrollYProgress, [0, 1], [260, -80]);
  const r = useTransform(scrollYProgress, [0, 1], [-6, 6]);
  return (
    <section ref={ref} className="relative overflow-hidden bg-ivory-2 py-24 md:py-40">
      <div className="mx-auto grid max-w-[1600px] grid-cols-12 gap-4 px-5 md:px-10">
        <div className="col-span-12 md:col-span-4 md:pt-24">
          <p className="eyebrow mb-5">Lookbook · Vol. 01</p>
          <SplitText text="Colour, confidence and a little drama." className="display text-5xl md:text-6xl leading-[0.95]" />
          <Reveal delay={0.2}>
            <p className="mt-6 max-w-sm text-mute leading-relaxed">
              Styled in-house and shot for the season. See something you love? Every look links straight to the pieces.
            </p>
            <Link href="/new-arrivals" className="mt-8 inline-flex items-center gap-3 border-b border-ink pb-1 text-sm font-medium">
              Shop the lookbook <ArrowIcon />
            </Link>
          </Reveal>
        </div>
        <motion.div style={{ y: a }} className="col-span-7 md:col-span-4 mt-12 md:mt-0">
          <div className="aspect-[9/14] overflow-hidden">
            <LazyVideo src={V.look} poster={img("photo-1764593188189-71d5b94870d4", 700, 1100)} className="h-full w-full object-cover" label="Lookbook film" />
          </div>
        </motion.div>
        <div className="col-span-5 md:col-span-4 flex flex-col gap-4">
          <motion.div style={{ y: b, rotate: r }} className="aspect-[4/5] overflow-hidden mt-24">
            <img src={img("photo-1764593188189-71d5b94870d4", 700, 875)} alt="Group in fashionable outfits" loading="lazy" className="h-full w-full object-cover" />
          </motion.div>
          <motion.div style={{ y: c }} className="aspect-[3/4] overflow-hidden md:w-3/4 md:ml-auto">
            <LazyVideo src={V.look2} poster={img("photo-1708170236215-b6edcad7f49a", 600, 800)} className="h-full w-full object-cover" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ───────────────── Trust strip ───────────────── */
export function Trust() {
  const items = [
    ["Secure checkout", "Pay online with card, transfer or USSD."],
    ["Delivery or pickup", "Delivered across Nigeria, or collect from the boutique."],
    ["Real people on WhatsApp", "Ask about fit, stock or styling before you buy."],
    ["Order confirmation", "Every order gets a reference and status updates."],
  ];
  return (
    <section className="border-y border-line">
      <div className="mx-auto grid max-w-[1600px] grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        {items.map(([t, d], i) => (
          <Reveal key={t} delay={i * 0.08} y={20} className="border-line p-8 md:p-10 sm:[&:nth-child(odd)]:border-r lg:border-r lg:last:border-r-0 border-b lg:border-b-0">
            <span className="display text-3xl text-lime-deep">0{i + 1}</span>
            <p className="mt-6 font-medium">{t}</p>
            <p className="mt-2 text-sm text-mute leading-relaxed">{d}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ───────────────── Visit the boutique ───────────────── */
export function Visit() {
  return (
    <section className="mx-auto max-w-[1600px] px-5 md:px-10 py-24 md:py-36">
      <div className="grid gap-10 md:grid-cols-2 md:gap-16 items-center">
        <div>
          <p className="eyebrow mb-5">Visit the boutique</p>
          <SplitText text="Come try it on." className="display text-6xl md:text-8xl leading-[0.9]" />
          <Reveal delay={0.15}>
            <p className="mt-6 text-lg">{site.locationLine}</p>
            <ul className="mt-6 max-w-sm divide-y divide-line border-y border-line text-sm">
              {site.hours.map((h) => (
                <li key={h.d} className="flex justify-between py-3"><span>{h.d}</span><span className="tabular-nums">{h.t}</span></li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(site.mapQuery)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-medium text-ivory hover:bg-lime hover:text-ink transition-colors"
              >
                Get directions <ArrowIcon />
              </a>
              <Link href="/location" className="inline-flex items-center rounded-full border border-ink px-6 py-3.5 text-sm font-medium hover:bg-ink hover:text-ivory transition-colors">
                Store details
              </Link>
            </div>
          </Reveal>
        </div>
        <Reveal y={60}>
          <div className="relative aspect-square overflow-hidden rounded-[28px] bg-ivory-2">
            <iframe
              title="Map showing KGF Boutiques around IMSU Junction, Owerri"
              src={`https://www.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&z=15&output=embed`}
              className="absolute inset-0 h-full w-full grayscale-[0.9] contrast-[1.1]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <span className="eyebrow absolute left-4 top-4 rounded-full bg-lime px-3 py-1.5 text-ink">IMSU Junction</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ───────────────── Closing CTA ───────────────── */
export function ClosingCTA() {
  return (
    <section className="relative overflow-hidden bg-lime text-ink">
      <Link href="/shop" className="group block py-10 md:py-16" aria-label="Shop the collection">
        <div className="marquee-track flex w-max" style={{ ["--marquee-speed" as string]: "22s" }} aria-hidden>
          {[0, 1].map((k) => (
            <div key={k} className="flex shrink-0 items-center">
              {["Shop the collection", "New season", "Women", "Men", "Accessories"].map((t) => (
                <span key={t} className="flex items-center">
                  <span className="display px-8 text-[14vw] md:text-[9vw] leading-none transition-all group-hover:italic">{t}</span>
                  <span className="text-[4vw]">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </Link>
    </section>
  );
}

export { V as videos };
