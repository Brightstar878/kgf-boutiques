import Marquee from "@/components/Marquee";
import {
  Hero, Manifesto, Categories, NewArrivalsRail, EditorialBand, Featured, Lookbook, Trust, Visit, ClosingCTA,
} from "@/components/HomeSections";
import { newArrivals, products } from "@/lib/products";

export default function Home() {
  const featured = products.filter((p) => p.featured).slice(0, 8);
  return (
    <>
      <Hero />
      <Marquee items={["New season", "Women", "Men", "Accessories", "Owerri", "Delivery or pickup", "Order on WhatsApp", "Secure checkout"]} />
      <Manifesto />
      <Categories />
      <NewArrivalsRail items={newArrivals()} />
      <Featured items={featured} />
      <EditorialBand />
      <Lookbook />
      <Trust />
      <Visit />
      <ClosingCTA />
    </>
  );
}
