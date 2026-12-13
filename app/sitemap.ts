import type { MetadataRoute } from "next";
import { products } from "@/lib/products";

const base = process.env.NEXT_PUBLIC_SITE_URL || "https://kgf-boutiques.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/shop", "/women", "/men", "/accessories", "/new-arrivals", "/about", "/contact", "/location"];
  return [
    ...pages.map((p) => ({ url: base + p, changeFrequency: "weekly" as const, priority: p === "" ? 1 : 0.8 })),
    ...products.map((p) => ({ url: `${base}/product/${p.slug}`, lastModified: p.publishedAt, priority: 0.7 })),
  ];
}
