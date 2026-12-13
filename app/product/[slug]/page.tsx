import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProductView from "@/components/ProductView";
import ProductCard from "@/components/ProductCard";
import { SplitText } from "@/components/motion";
import { bySlug, img, priceOf, products, related, stockState } from "@/lib/products";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = bySlug(slug);
  if (!p) return {};
  return {
    title: p.title,
    description: p.description.slice(0, 155),
    alternates: { canonical: `/product/${p.slug}` },
    openGraph: { title: p.title, description: p.description, images: [{ url: img(p.images[0], 1200, 1500), alt: p.alt }] },
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = bySlug(slug);
  if (!p) notFound();
  const rel = related(p);
  const base = process.env.NEXT_PUBLIC_SITE_URL || "https://kgf-boutiques.vercel.app";
  const ld = [
    {
      "@context": "https://schema.org",
      "@type": "Product",
      name: p.title,
      sku: p.sku,
      productID: p.id,
      description: p.description,
      image: p.images.map((i) => img(i, 1200, 1500)),
      brand: { "@type": "Brand", name: site.name },
      offers: {
        "@type": "Offer",
        priceCurrency: "NGN",
        price: priceOf(p),
        availability: stockState(p) === "out" ? "https://schema.org/OutOfStock" : "https://schema.org/InStock",
        url: `${base}/product/${p.slug}`,
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: base },
        { "@type": "ListItem", position: 2, name: p.category, item: `${base}/${p.category}` },
        { "@type": "ListItem", position: 3, name: p.title },
      ],
    },
  ];
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <ProductView p={p} />
      <section className="mx-auto max-w-[1600px] px-5 md:px-10 py-24 md:py-36">
        <SplitText text="You might also like" className="display text-5xl md:text-7xl mb-12" />
        <div className="grid grid-cols-2 gap-x-3 gap-y-10 md:grid-cols-4 md:gap-x-5">
          {rel.map((r, i) => <ProductCard key={r.id} p={r} index={i} />)}
        </div>
      </section>
    </>
  );
}
