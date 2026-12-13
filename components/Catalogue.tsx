"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useMemo, useState } from "react";
import ProductCard from "./ProductCard";
import { CloseIcon, FilterIcon, SearchIcon } from "./Icons";
import { collections, priceOf, stockState, type Category, type Product } from "@/lib/products";
import { naira } from "@/lib/site";
import { track } from "@/lib/track";

type Sort = "featured" | "newest" | "price-asc" | "price-desc" | "relevance";

const PRICE = [
  { id: "u25", label: "Under ₦25,000", f: (n: number) => n < 25000 },
  { id: "25-50", label: "₦25,000 – ₦50,000", f: (n: number) => n >= 25000 && n <= 50000 },
  { id: "o50", label: "Over ₦50,000", f: (n: number) => n > 50000 },
];

export default function Catalogue({
  items, initialQuery = "", showCategory = true,
}: { items: Product[]; initialQuery?: string; showCategory?: boolean }) {
  const [q, setQ] = useState(initialQuery);
  const [cats, setCats] = useState<Category[]>([]);
  const [sizes, setSizes] = useState<string[]>([]);
  const [colours, setColours] = useState<string[]>([]);
  const [cols, setCols] = useState<string[]>([]);
  const [price, setPrice] = useState<string | null>(null);
  const [inStock, setInStock] = useState(false);
  const [sort, setSort] = useState<Sort>(initialQuery ? "relevance" : "featured");
  const [panel, setPanel] = useState(false);
  const [limit, setLimit] = useState(12);

  useEffect(() => setQ(initialQuery), [initialQuery]);
  useEffect(() => {
    if (!q.trim()) return;
    const t = setTimeout(() => track("search", { search_string: q.trim() }), 800);
    return () => clearTimeout(t);
  }, [q]);

  const allSizes = useMemo(() => [...new Set(items.flatMap((p) => p.sizes))], [items]);
  const allColours = useMemo(() => [...new Map(items.flatMap((p) => p.colours).map((c) => [c.name, c])).values()], [items]);
  const allCols = useMemo(() => [...new Set(items.flatMap((p) => p.collections))], [items]);

  const results = useMemo(() => {
    const terms = q.toLowerCase().trim().split(/\s+/).filter(Boolean);
    const score = (p: Product) => {
      if (!terms.length) return 1;
      const hay = `${p.title} ${p.sku} ${p.category} ${p.collections.join(" ")} ${p.description}`.toLowerCase();
      return terms.reduce((s, t) => s + (p.title.toLowerCase().includes(t) ? 3 : 0) + (p.sku.toLowerCase().includes(t) ? 3 : 0) + (hay.includes(t) ? 1 : 0), 0);
    };
    let r = items
      .map((p) => ({ p, s: score(p) }))
      .filter(({ p, s }) =>
        s > 0 &&
        (!cats.length || cats.includes(p.category)) &&
        (!sizes.length || sizes.some((z) => (p.stock[z] ?? 0) > 0)) &&
        (!colours.length || p.colours.some((c) => colours.includes(c.name))) &&
        (!cols.length || p.collections.some((c) => cols.includes(c))) &&
        (!price || PRICE.find((x) => x.id === price)!.f(priceOf(p))) &&
        (!inStock || stockState(p) !== "out")
      );
    const by: Record<Sort, (a: typeof r[0], b: typeof r[0]) => number> = {
      relevance: (a, b) => b.s - a.s,
      featured: (a, b) => Number(!!b.p.featured) - Number(!!a.p.featured) || b.p.publishedAt.localeCompare(a.p.publishedAt),
      newest: (a, b) => b.p.publishedAt.localeCompare(a.p.publishedAt),
      "price-asc": (a, b) => priceOf(a.p) - priceOf(b.p),
      "price-desc": (a, b) => priceOf(b.p) - priceOf(a.p),
    };
    r = [...r].sort(by[sort]);
    return r.map((x) => x.p);
  }, [items, q, cats, sizes, colours, cols, price, inStock, sort]);

  const active = cats.length + sizes.length + colours.length + cols.length + (price ? 1 : 0) + (inStock ? 1 : 0);
  const reset = () => { setCats([]); setSizes([]); setColours([]); setCols([]); setPrice(null); setInStock(false); setQ(""); };
  const toggle = <T,>(arr: T[], set: (v: T[]) => void, v: T) => set(arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);

  const Filters = (
    <div className="space-y-8 text-sm">
      {showCategory && (
        <Group title="Category">
          {(["women", "men", "accessories"] as Category[]).map((c) => (
            <Chip key={c} on={cats.includes(c)} onClick={() => toggle(cats, setCats, c)}>{c[0].toUpperCase() + c.slice(1)}</Chip>
          ))}
        </Group>
      )}
      <Group title="Size">
        {allSizes.map((s) => <Chip key={s} on={sizes.includes(s)} onClick={() => toggle(sizes, setSizes, s)}>{s}</Chip>)}
      </Group>
      <Group title="Colour">
        {allColours.map((c) => (
          <Chip key={c.name} on={colours.includes(c.name)} onClick={() => toggle(colours, setColours, c.name)}>
            <span className="mr-1.5 inline-block h-3 w-3 rounded-full border border-ink/20 align-[-2px]" style={{ background: c.hex }} />{c.name}
          </Chip>
        ))}
      </Group>
      <Group title="Price">
        {PRICE.map((p) => <Chip key={p.id} on={price === p.id} onClick={() => setPrice(price === p.id ? null : p.id)}>{p.label}</Chip>)}
      </Group>
      <Group title="Collection">
        {allCols.map((c) => <Chip key={c} on={cols.includes(c)} onClick={() => toggle(cols, setCols, c)}>{collections[c] ?? c}</Chip>)}
      </Group>
      <Group title="Availability">
        <Chip on={inStock} onClick={() => setInStock(!inStock)}>In stock only</Chip>
      </Group>
    </div>
  );

  return (
    <div className="mx-auto max-w-[1600px] px-5 md:px-10 pb-28">
      {/* toolbar */}
      <div className="sticky top-16 md:top-20 z-30 -mx-5 md:-mx-10 mb-8 border-y border-line bg-ivory/90 px-5 md:px-10 backdrop-blur-xl">
        <div className="flex items-center gap-3 py-3">
          <label className="flex flex-1 items-center gap-2 rounded-full border border-line bg-ivory px-4 py-2.5 focus-within:border-ink transition-colors">
            <SearchIcon className="w-4 h-4 text-mute" />
            <span className="sr-only">Search products</span>
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by name, SKU or category" className="w-full bg-transparent text-sm outline-none" />
            {q && <button aria-label="Clear search" onClick={() => setQ("")}><CloseIcon className="w-4 h-4" /></button>}
          </label>
          <button onClick={() => setPanel(true)} className="lg:hidden flex items-center gap-2 rounded-full border border-ink px-4 py-2.5 text-sm">
            <FilterIcon /> Filter{active ? ` (${active})` : ""}
          </button>
          <label className="hidden sm:flex items-center gap-2 text-sm">
            <span className="text-mute">Sort</span>
            <select value={sort} onChange={(e) => setSort(e.target.value as Sort)} className="rounded-full border border-line bg-ivory px-3 py-2.5 outline-none">
              {q && <option value="relevance">Relevance</option>}
              <option value="featured">Featured</option>
              <option value="newest">Newest</option>
              <option value="price-asc">Price: low to high</option>
              <option value="price-desc">Price: high to low</option>
            </select>
          </label>
        </div>
      </div>

      <div className="grid gap-10 lg:grid-cols-[240px_1fr]">
        <aside className="hidden lg:block">
          <div className="sticky top-44">
            <div className="mb-6 flex items-center justify-between">
              <p className="eyebrow">Filter</p>
              {active > 0 && <button onClick={reset} className="text-xs underline underline-offset-4">Clear all</button>}
            </div>
            {Filters}
          </div>
        </aside>

        <div>
          <p className="mb-6 text-sm text-mute" aria-live="polite">
            {results.length} {results.length === 1 ? "piece" : "pieces"}{q ? <> for “<span className="text-ink">{q}</span>”</> : null}
          </p>
          {results.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-line py-24 text-center">
              <p className="display text-5xl">Nothing matches that.</p>
              <p className="mt-3 max-w-sm text-sm text-mute">Try a different word or remove a filter. You can also ask us on WhatsApp — new stock arrives every week.</p>
              <button onClick={reset} className="mt-6 rounded-full bg-ink px-6 py-3 text-sm text-ivory hover:bg-lime hover:text-ink transition-colors">Reset filters</button>
            </div>
          ) : (
            <>
              <motion.div layout className="grid grid-cols-2 gap-x-3 gap-y-10 md:grid-cols-3 md:gap-x-5 md:gap-y-14">
                <AnimatePresence mode="popLayout">
                  {results.slice(0, limit).map((p, i) => (
                    <motion.div key={p.id} layout exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.4 }}>
                      <ProductCard p={p} index={i} priority={i < 3} />
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.div>
              {results.length > limit && (
                <div className="mt-16 flex flex-col items-center gap-4">
                  <p className="text-xs text-mute">Showing {limit} of {results.length}</p>
                  <div className="h-px w-48 bg-line"><div className="h-px bg-ink" style={{ width: `${(limit / results.length) * 100}%` }} /></div>
                  <button onClick={() => setLimit((l) => l + 12)} className="rounded-full border border-ink px-8 py-3 text-sm hover:bg-ink hover:text-ivory transition-colors">Load more</button>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* mobile filter sheet */}
      <AnimatePresence>
        {panel && (
          <>
            <motion.div className="fixed inset-0 z-[70] bg-ink/50" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setPanel(false)} />
            <motion.div
              role="dialog" aria-modal="true" aria-label="Filters"
              className="fixed inset-x-0 bottom-0 z-[71] max-h-[85dvh] overflow-y-auto rounded-t-3xl bg-ivory p-6"
              data-lenis-prevent
              initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }}
              transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
            >
              <div className="mb-6 flex items-center justify-between">
                <p className="display text-3xl">Filter</p>
                <button aria-label="Close filters" onClick={() => setPanel(false)}><CloseIcon /></button>
              </div>
              <label className="mb-8 flex items-center gap-2 text-sm">
                <span className="text-mute">Sort</span>
                <select value={sort} onChange={(e) => setSort(e.target.value as Sort)} className="flex-1 rounded-full border border-line bg-ivory px-3 py-2.5">
                  <option value="featured">Featured</option>
                  <option value="newest">Newest</option>
                  <option value="price-asc">Price: low to high</option>
                  <option value="price-desc">Price: high to low</option>
                </select>
              </label>
              {Filters}
              <div className="sticky bottom-0 -mx-6 mt-8 flex gap-3 border-t border-line bg-ivory px-6 pt-4">
                <button onClick={reset} className="flex-1 rounded-full border border-ink py-3.5 text-sm">Clear</button>
                <button onClick={() => setPanel(false)} className="flex-[2] rounded-full bg-ink py-3.5 text-sm text-ivory">Show {results.length} pieces</button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

function Group({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <fieldset>
      <legend className="eyebrow mb-3 text-mute">{title}</legend>
      <div className="flex flex-wrap gap-2">{children}</div>
    </fieldset>
  );
}
function Chip({ on, onClick, children }: { on: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onClick}
      className={`rounded-full border px-3.5 py-1.5 text-[13px] transition-colors ${on ? "border-ink bg-ink text-ivory" : "border-line hover:border-ink"}`}
    >
      {children}
    </button>
  );
}

export { naira };
