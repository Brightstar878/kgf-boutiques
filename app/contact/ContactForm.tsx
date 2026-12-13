"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { track } from "@/lib/track";

export default function ContactForm() {
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const field = "mt-1.5 w-full rounded-xl border border-line bg-ivory px-4 py-3.5 outline-none focus:border-ink transition-colors";
  return (
    <div className="rounded-[32px] bg-ivory-2 p-6 md:p-10">
      <AnimatePresence mode="wait">
        {sent ? (
          <motion.div key="ok" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex min-h-[420px] flex-col justify-center">
            <p className="display text-6xl">Message received.</p>
            <p className="mt-4 text-mute">We&apos;ll get back to you shortly — usually on WhatsApp.</p>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            exit={{ opacity: 0, y: -20 }}
            className="space-y-5"
            onSubmit={async (e) => {
              e.preventDefault();
              if (busy) return;
              setBusy(true);
              const f = new FormData(e.currentTarget);
              const payload = Object.fromEntries(f.entries());
              try {
                await fetch("/api/contact", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(payload) });
              } catch {}
              track("lead", { source: "contact_form", topic: payload.topic });
              setSent(true);
            }}
          >
            <p className="display text-4xl">Send a message</p>
            <div><label htmlFor="c-name" className="text-sm">Name</label><input id="c-name" name="name" required autoComplete="name" className={field} /></div>
            <div className="grid gap-5 sm:grid-cols-2">
              <div><label htmlFor="c-phone" className="text-sm">Phone</label><input id="c-phone" name="phone" type="tel" required autoComplete="tel" className={field} /></div>
              <div><label htmlFor="c-email" className="text-sm">Email (optional)</label><input id="c-email" name="email" type="email" autoComplete="email" className={field} /></div>
            </div>
            <div>
              <label htmlFor="c-topic" className="text-sm">About</label>
              <select id="c-topic" name="topic" className={field}>
                <option>Product enquiry</option><option>An existing order</option><option>Sizing help</option><option>Something else</option>
              </select>
            </div>
            <div><label htmlFor="c-msg" className="text-sm">Message</label><textarea id="c-msg" name="message" rows={5} required className={field} /></div>
            <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
            <button disabled={busy} className="w-full rounded-full bg-ink py-4 font-semibold text-ivory hover:bg-lime hover:text-ink transition-colors disabled:opacity-60">
              {busy ? "Sending…" : "Send message"}
            </button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
