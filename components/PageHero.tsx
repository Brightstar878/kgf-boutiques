"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { LazyVideo, SplitText } from "./motion";
import { img } from "@/lib/products";

/** Full-bleed category banner with video (or image), parallax and split headline. */
export default function PageHero({
  eyebrow, title, italic, lede, image, video, videoMobile, count,
}: { eyebrow: string; title: string; italic?: string; lede: string; image: string; video?: string; videoMobile?: string; count?: number }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const s = useTransform(scrollYProgress, [0, 1], [1.05, 1.2]);
  const o = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  return (
    <section ref={ref} className="relative h-[78vh] md:h-[88vh] overflow-hidden bg-ink text-ivory grain">
      <motion.div style={{ y, scale: s }} className="absolute inset-0">
        {video ? (
          <>
            <LazyVideo eager src={videoMobile ?? video} poster={img(image, 900, 1400)} className="h-full w-full object-cover md:hidden" />
            <LazyVideo eager src={video} poster={img(image, 1600, 1000)} className="hidden h-full w-full object-cover md:block" />
          </>
        ) : (
          <img src={img(image, 1800, 1100)} alt="" className="h-full w-full object-cover" />
        )}
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-b from-ink/50 via-ink/20 to-ink/80" />
      <motion.div style={{ opacity: o }} className="relative z-10 mx-auto flex h-full max-w-[1600px] flex-col justify-end px-5 pb-12 md:px-10 md:pb-16">
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }} className="eyebrow mb-5 text-lime">
          {eyebrow}
        </motion.p>
        <h1 className="display text-[22vw] md:text-[13vw] leading-[0.8]">
          <SplitText as="p" immediate delay={0.6} text={title} />
          {italic && <SplitText as="p" immediate delay={0.75} text={italic} className="italic text-lime" />}
        </h1>
        <div className="mt-6 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <motion.p initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1, duration: 0.8 }} className="max-w-md text-lg text-ivory/85">
            {lede}
          </motion.p>
          {count !== undefined && (
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.3 }} className="eyebrow text-ivory/70">
              {count} pieces
            </motion.p>
          )}
        </div>
      </motion.div>
    </section>
  );
}
