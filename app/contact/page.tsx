import type { Metadata } from "next";
import ContactForm from "./ContactForm";
import { SplitText } from "@/components/motion";
import { site, waLink } from "@/lib/site";
import { WhatsAppIcon } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact KGF Boutiques in Owerri — WhatsApp, enquiry form and store details.",
  alternates: { canonical: "/contact" },
};

export default function Contact() {
  return (
    <section className="mx-auto max-w-[1400px] px-5 md:px-10 pt-32 md:pt-44 pb-28">
      <div className="grid gap-16 lg:grid-cols-2">
        <div>
          <p className="eyebrow mb-5">Contact</p>
          <SplitText as="h1" immediate delay={0.5} text="Talk to us." className="display text-[20vw] md:text-[9vw] leading-[0.85]" />
          <p className="mt-8 max-w-md text-lg text-ink-2">Questions about sizes, stock or an order? WhatsApp is fastest. You can also send a message below.</p>
          <a href={waLink(`Hello ${site.name}, I have a question.`)} target="_blank" rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-3 rounded-full bg-lime px-7 py-4 font-semibold text-ink hover:bg-ink hover:text-lime transition-colors">
            <WhatsAppIcon /> Chat on WhatsApp
          </a>
          <dl className="mt-14 grid gap-6 sm:grid-cols-2 text-sm">
            <div><dt className="eyebrow text-mute mb-2">Boutique</dt><dd>{site.locationLine}</dd></div>
            <div><dt className="eyebrow text-mute mb-2">Hours</dt><dd>{site.hours.map((h) => <p key={h.d}>{h.d}: {h.t}</p>)}</dd></div>
          </dl>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
