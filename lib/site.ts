// Business settings. Everything KGF must confirm lives here so it can be
// swapped in one place (later: the admin Settings screen in Supabase).
export const site = {
  name: "KGF Boutiques",
  short: "KGF",
  tagline: "Owerri's edit of modern dressing",
  city: "Owerri, Imo State",
  // Brief: initial location reference only — no invented street address.
  locationLine: "Around IMSU Junction, Owerri, Imo State",
  mapQuery: "IMSU Junction, Owerri, Imo State, Nigeria",
  // TODO(KGF): replace with the business WhatsApp number (international format, no +).
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "2348000000000",
  phoneDisplay: process.env.NEXT_PUBLIC_PHONE_DISPLAY || "",
  email: process.env.NEXT_PUBLIC_BUSINESS_EMAIL || "",
  // TODO(KGF): confirm opening hours.
  hours: [
    { d: "Monday – Saturday", t: "9:00am – 8:00pm" },
    { d: "Sunday", t: "2:00pm – 7:00pm" },
  ],
  // TODO(KGF): confirm delivery zones and fees (brief §7 open decision).
  delivery: [
    { id: "owerri", label: "Within Owerri", fee: 2500, eta: "Same or next day" },
    { id: "imo", label: "Elsewhere in Imo State", fee: 4000, eta: "1–2 days" },
    { id: "nationwide", label: "Rest of Nigeria", fee: 7000, eta: "2–5 days" },
  ],
  pickup: "Free pickup at the boutique, around IMSU Junction",
  instagram: "",
  facebook: "",
};

export const naira = (n: number) =>
  "₦" + Math.round(n).toLocaleString("en-NG");

export const waLink = (text: string) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
