"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { useCart } from "@/lib/cart";
import { BagIcon, CloseIcon, SearchIcon } from "./Icons";

const nav = [
  { href: "/shop", label: "Shop All" },
  { href: "/women", label: "Women" },
  { href: "/men", label: "Men" },
  { href: "/accessories", label: "Accessories" },
  { href: "/new-arrivals", label: "New In" },
];
const nav2 = [
  { href: "/about", label: "About" },
  { href: "/location", label: "Visit" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const path = usePathname();
  const router = useRouter();
  const { count, setOpen } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState(false);
  const [q, setQ] = useState("");
  const last = useRef(0);
  const searchRef = useRef<HTMLInputElement>(null);

  const overHero = path === "/" || path === "/men" || path === "/women" || path === "/accessories" || path === "/new-arrivals" || path === "/about";
  const light = overHero && !scrolled && !menu;

  useEffect(() => {
    const on = () => {
      const y = window.scrollY;
      setScrolled(y > 60);
      setHidden(y > 400 && y > last.current);
      last.current = y;
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    setMenu(false);
    setSearch(false);
  }, [path]);

  useEffect(() => {
    if (search) setTimeout(() => searchRef.current?.focus(), 50);
  }, [search]);

  return (
    <>
      <motion.header
        initial={{ y: -80 }}
        animate={{ y: hidden && !menu ? -100 : 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
          light ? "text-ivory" : "text-ink"
        } ${scrolled && !menu ? "bg-ivory/85 backdrop-blur-xl border-b border-line" : "bg-transparent"}`}
      >
        <div className="mx-auto flex h-16 md:h-20 max-w-[1600px] items-center justify-between px-5 md:px-10">
          <button
            className="lg:hidden -ml-1 flex flex-col gap-[5px] p-2"
            aria-label={menu ? "Close menu" : "Open menu"}
            aria-expanded={menu}
            onClick={() => setMenu((m) => !m)}
          >
            <span className={`block h-px w-6 bg-current transition-transform duration-500 ${menu ? "translate-y-[3px] rotate-45" : ""}`} />
            <span className={`block h-px w-6 bg-current transition-transform duration-500 ${menu ? "-translate-y-[3px] -rotate-45" : ""}`} />
          </button>

          <nav className="hidden lg:flex items-center gap-7 text-[13px] font-medium" aria-label="Primary">
            {nav.map((n) => (
              <Link key={n.href} href={n.href} className="group relative py-1">
                {n.label}
                <span className={`absolute left-0 -bottom-0.5 h-px w-full origin-left bg-current transition-transform duration-500 ${path === n.href ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"}`} />
              </Link>
            ))}
          </nav>

          <Link href="/" aria-label="KGF Boutiques home" className="absolute left-1/2 -translate-x-1/2 flex items-baseline gap-2">
            <span className="display text-3xl md:text-4xl leading-none">KGF</span>
            <span className="eyebrow hidden sm:inline !text-[9px] opacity-80">Boutiques</span>
          </Link>

          <div className="flex items-center gap-1 md:gap-5 text-[13px] font-medium">
            <div className="hidden lg:flex items-center gap-7 mr-2">
              {nav2.map((n) => (
                <Link key={n.href} href={n.href} className="hover:opacity-60 transition-opacity">{n.label}</Link>
              ))}
            </div>
            <button className="p-2" aria-label="Search" onClick={() => setSearch(true)}>
              <SearchIcon />
            </button>
            <button className="relative p-2 flex items-center gap-2" aria-label={`Open bag, ${count} items`} onClick={() => setOpen(true)}>
              <BagIcon />
              <AnimatePresence>
                {count > 0 && (
                  <motion.span
                    key={count}
                    initial={{ scale: 0.4, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="absolute -right-0.5 -top-0.5 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-lime px-1 text-[10px] font-bold text-ink"
                  >
                    {count}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {menu && (
          <motion.div
            className="fixed inset-0 z-40 bg-ink text-ivory lg:hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="flex h-full flex-col justify-between px-6 pb-10 pt-28">
              <ul className="space-y-1">
                {[...nav, ...nav2].map((n, i) => (
                  <li key={n.href} className="overflow-hidden">
                    <motion.div
                      initial={{ y: "100%" }}
                      animate={{ y: 0 }}
                      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.25 + i * 0.05 }}
                    >
                      <Link href={n.href} className="display block text-5xl py-1 active:text-lime">
                        {n.label}
                      </Link>
                    </motion.div>
                  </li>
                ))}
              </ul>
              <p className="eyebrow text-lime">Owerri · Around IMSU Junction</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Search overlay */}
      <AnimatePresence>
        {search && (
          <motion.div
            className="fixed inset-0 z-[60] bg-ink/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSearch(false)}
          >
            <motion.form
              role="search"
              onClick={(e) => e.stopPropagation()}
              onSubmit={(e) => {
                e.preventDefault();
                router.push(`/shop?q=${encodeURIComponent(q.trim())}`);
                setSearch(false);
              }}
              initial={{ y: -40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -40, opacity: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="bg-ivory px-5 md:px-10 py-8 md:py-12"
            >
              <div className="mx-auto max-w-5xl">
                <div className="flex items-center justify-between mb-4">
                  <label htmlFor="site-search" className="eyebrow text-mute">Search the boutique</label>
                  <button type="button" aria-label="Close search" onClick={() => setSearch(false)}><CloseIcon /></button>
                </div>
                <input
                  id="site-search"
                  ref={searchRef}
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Dresses, blazers, KGF-W-…"
                  className="display w-full bg-transparent text-4xl md:text-7xl outline-none placeholder:text-ink/20 border-b border-ink pb-3"
                />
                <div className="mt-5 flex flex-wrap gap-2 text-sm">
                  {["Dress", "Suit", "Blazer", "Watch", "Bag", "Shirt"].map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => { router.push(`/shop?q=${t}`); setSearch(false); }}
                      className="rounded-full border border-ink/20 px-4 py-1.5 hover:bg-lime hover:border-lime transition-colors"
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>
            </motion.form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
