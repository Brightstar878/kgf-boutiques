import type { Metadata } from "next";
import Catalogue from "@/components/Catalogue";
import PageHero from "@/components/PageHero";
import { categoryMeta, products } from "@/lib/products";

const meta = categoryMeta.women;
const items = products.filter((p) => p.category === "women");

export const metadata: Metadata = {
  title: "Women",
  description: `${meta.lede} Shop Women at KGF Boutiques, Owerri.`,
  alternates: { canonical: "/women" },
};

export default function Page() {
  return (
    <>
      <PageHero eyebrow="KGF Boutiques · Women" title={meta.title} lede={meta.lede} image={meta.hero} video={meta.video} videoMobile={meta.videoMobile} count={items.length} />
      <div className="pt-0">
        <Catalogue items={items} showCategory={false} />
      </div>
    </>
  );
}
