import type { Metadata } from "next";
import Catalogue from "@/components/Catalogue";
import PageHero from "@/components/PageHero";
import { categoryMeta, products } from "@/lib/products";

const meta = categoryMeta.accessories;
const items = products.filter((p) => p.category === "accessories");

export const metadata: Metadata = {
  title: "Accessories",
  description: `${meta.lede} Shop Accessories at KGF Boutiques, Owerri.`,
  alternates: { canonical: "/accessories" },
};

export default function Page() {
  return (
    <>
      <PageHero eyebrow="KGF Boutiques · Accessories" title={meta.title} lede={meta.lede} image={meta.hero} video={meta.video} videoMobile={meta.videoMobile} count={items.length} />
      <div className="pt-0">
        <Catalogue items={items} showCategory={false} />
      </div>
    </>
  );
}
