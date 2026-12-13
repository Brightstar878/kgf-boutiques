import type { Metadata } from "next";
import Catalogue from "@/components/Catalogue";
import PageHero from "@/components/PageHero";
import { categoryMeta, products } from "@/lib/products";

const meta = categoryMeta.men;
const items = products.filter((p) => p.category === "men");

export const metadata: Metadata = {
  title: "Men",
  description: `${meta.lede} Shop Men at KGF Boutiques, Owerri.`,
  alternates: { canonical: "/men" },
};

export default function Page() {
  return (
    <>
      <PageHero eyebrow="KGF Boutiques · Men" title={meta.title} lede={meta.lede} image={meta.hero} video={meta.video} videoMobile={meta.videoMobile} count={items.length} />
      <div className="pt-0">
        <Catalogue items={items} showCategory={false} />
      </div>
    </>
  );
}
