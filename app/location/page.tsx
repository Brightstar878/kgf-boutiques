import type { Metadata } from "next";
import { Visit } from "@/components/HomeSections";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Visit the boutique",
  description: `Find KGF Boutiques ${site.locationLine}. Opening hours, directions and contact.`,
  alternates: { canonical: "/location" },
};

export default function Location() {
  const ld = {
    "@context": "https://schema.org",
    "@type": "ClothingStore",
    name: site.name,
    address: { "@type": "PostalAddress", addressLocality: "Owerri", addressRegion: "Imo State", addressCountry: "NG" },
    areaServed: "Nigeria",
    currenciesAccepted: "NGN",
  };
  return (
    <div className="pt-16 md:pt-20">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <Visit />
    </div>
  );
}
