import type { Metadata } from "next";
import Catalogue from "@/components/Catalogue";
import PageHero from "@/components/PageHero";
import { newArrivals } from "@/lib/products";

export const metadata: Metadata = {
  title: "New Arrivals",
  description: "The latest pieces to land at KGF Boutiques, Owerri.",
  alternates: { canonical: "/new-arrivals" },
};

export default function Page() {
  const items = newArrivals();
  return (
    <>
      <PageHero
        eyebrow="Just landed this week"
        title="New"
        italic="arrivals"
        lede="Fresh pieces for women and men, plus the accessories to finish them."
        image="photo-1764593188189-71d5b94870d4"
        video="https://videos.pexels.com/video-files/9541123/9541123-hd_2048_1080_25fps.mp4"
        videoMobile="https://videos.pexels.com/video-files/38393667/16303017_720_1280_30fps.mp4"
        count={items.length}
      />
      <Catalogue items={items} />
    </>
  );
}
