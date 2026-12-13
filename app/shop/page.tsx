import type { Metadata } from "next";
import Catalogue from "@/components/Catalogue";
import { SplitText } from "@/components/motion";
import Marquee from "@/components/Marquee";
import { products } from "@/lib/products";

export const metadata: Metadata = {
  title: "Shop All",
  description: "Shop every piece at KGF Boutiques — women, men and accessories, priced in Naira.",
  alternates: { canonical: "/shop" },
};

export default async function Shop({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q = "" } = await searchParams;
  return (
    <>
      <section className="mx-auto max-w-[1600px] px-5 md:px-10 pt-32 md:pt-44 pb-10">
        <p className="eyebrow mb-5 flex items-center gap-3"><span className="h-px w-10 bg-ink" /> The full boutique</p>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SplitText as="h1" immediate delay={0.5} text="Shop all" className="display text-[22vw] md:text-[12vw] leading-[0.8]" />
          <p className="max-w-sm text-mute">{products.length} pieces across women, men and accessories. Filter by size, colour, price or collection.</p>
        </div>
      </section>
      <Marquee items={["Women", "Men", "Accessories", "New season", "Evening", "Workwear", "Weekend", "Gifting"]} className="bg-ink text-lime mb-0" speed={40} />
      <div className="pt-0">
        <Catalogue items={products} initialQuery={q} />
      </div>
    </>
  );
}
