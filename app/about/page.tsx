import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { Reveal, SplitText, LazyVideo } from "@/components/motion";
import Marquee from "@/components/Marquee";
import { img } from "@/lib/products";
import { ArrowIcon } from "@/components/Icons";

export const metadata: Metadata = {
  title: "About",
  description: "KGF Boutiques is a fashion boutique in Owerri, around IMSU Junction, dressing women and men for every occasion.",
  alternates: { canonical: "/about" },
};

const values = [
  ["Chosen, not stocked", "Every piece earns its place on the rail. We'd rather carry fewer things we believe in."],
  ["Honest about fit", "Ask us anything on WhatsApp. If it won't suit you, we'll say so."],
  ["Owerri first", "We dress for the way this city lives — work, church, owambe and everything after."],
];

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="Our story"
        title="Dressed on"
        italic="purpose."
        lede="A boutique in Owerri for people who care how they show up."
        image="photo-1764593188189-71d5b94870d4"
        video="https://videos.pexels.com/video-files/7626403/7626403-hd_1920_1080_25fps.mp4"
        videoMobile="https://videos.pexels.com/video-files/9690685/9690685-hd_720_1280_30fps.mp4"
      />
      <section className="mx-auto grid max-w-[1400px] gap-12 px-5 md:px-10 py-24 md:py-40 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="eyebrow mb-6">KGF Boutiques</p>
          <SplitText text="A small boutique with a big wardrobe." className="display text-5xl md:text-7xl leading-[0.92]" />
        </div>
        <Reveal className="md:col-span-6 md:col-start-7 space-y-6 text-lg leading-relaxed text-ink-2">
          <p>KGF Boutiques sits around IMSU Junction in Owerri, dressing women and men who want to look put-together without trying too hard.</p>
          <p>We edit each season down to the pieces we&apos;d wear ourselves — clean tailoring, statement dresses, easy weekend shirts and the accessories that finish a look.</p>
          <p>Shop online and we&apos;ll deliver, or come in, try things on and leave with something you love.</p>
        </Reveal>
      </section>
      <Marquee big items={["Women", "Men", "Accessories", "Owerri"]} className="bg-ink text-ivory" speed={40} />
      <section className="mx-auto max-w-[1400px] px-5 md:px-10 py-24 md:py-36">
        <div className="grid gap-4 md:grid-cols-3">
          {values.map(([t, d], i) => (
            <Reveal key={t} delay={i * 0.1} className="rounded-3xl bg-ivory-2 p-8 md:p-10">
              <span className="display text-6xl text-lime-deep">0{i + 1}</span>
              <p className="display mt-10 text-4xl">{t}</p>
              <p className="mt-4 text-mute leading-relaxed">{d}</p>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="grid md:grid-cols-2">
        <div className="aspect-square md:aspect-auto overflow-hidden">
          <img src={img("photo-1777915836952-3c54a7888145", 1200, 1200)} alt="Dressing room with mirror lights and clothing rails" className="h-full w-full object-cover" loading="lazy" />
        </div>
        <div className="flex flex-col justify-center bg-lime p-10 md:p-20">
          <SplitText text="Come and see the rails in person." className="display text-5xl md:text-7xl leading-[0.92]" />
          <Link href="/location" className="mt-10 inline-flex w-fit items-center gap-3 rounded-full bg-ink px-7 py-4 text-sm font-semibold text-ivory">
            Visit the boutique <ArrowIcon />
          </Link>
        </div>
      </section>
      <section className="h-[70vh] overflow-hidden bg-ink">
        <LazyVideo src="https://videos.pexels.com/video-files/9120315/9120315-hd_2048_1080_25fps.mp4" className="h-full w-full object-cover opacity-90" />
      </section>
    </>
  );
}
