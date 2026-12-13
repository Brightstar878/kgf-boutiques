"use client";

import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { track } from "@/lib/track";
import { site, waLink } from "@/lib/site";
import { WhatsAppIcon } from "./Icons";

/** Smooth scrolling + page-view tracking + scroll reset on navigation. */
export function SmoothScroll() {
  const path = usePathname();
  const lenis = useRef<Lenis | null>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const l = new Lenis({ duration: 1.15, smoothWheel: true });
    lenis.current = l;
    let raf = 0;
    const loop = (t: number) => {
      l.raf(t);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      l.destroy();
    };
  }, []);

  useEffect(() => {
    lenis.current?.scrollTo(0, { immediate: true });
    track("page_view", { title: document.title });
  }, [path]);

  return null;
}

/** Floating WhatsApp button (brief §10). Hidden on checkout to keep focus. */
export function WhatsAppFab() {
  const path = usePathname();
  const hide = path.startsWith("/checkout") || path.startsWith("/admin");
  const onProduct = path.startsWith("/product");
  return (
    <AnimatePresence>
      {!hide && (
        <motion.a
          href={waLink(`Hello ${site.name}, I'd like to make an enquiry.`)}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => track("whatsapp_click", { placement: "floating" })}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0, opacity: 0 }}
          transition={{ delay: 1.6, type: "spring", stiffness: 260, damping: 18 }}
          className={`group fixed bottom-5 right-5 z-40 ${onProduct ? "hidden lg:flex" : "flex"} items-center gap-2 rounded-full bg-ink py-3 pl-3 pr-3 text-ivory shadow-2xl shadow-ink/30 hover:pr-5 transition-all duration-500`}
          aria-label="Chat with KGF on WhatsApp"
        >
          <span className="grid h-8 w-8 place-items-center rounded-full bg-lime text-ink"><WhatsAppIcon className="w-4 h-4" /></span>
          <span className="max-w-0 overflow-hidden whitespace-nowrap text-sm transition-all duration-500 group-hover:max-w-[140px]">Chat with us</span>
        </motion.a>
      )}
    </AnimatePresence>
  );
}
