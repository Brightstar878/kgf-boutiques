// Catalogue. Shape mirrors the planned Supabase `products` / `variants` tables
// so moving to the database is a data copy, not a rewrite.

export type Category = "women" | "men" | "accessories";

export type Product = {
  id: string; // stable product ID used across analytics, Meta feed and orders
  sku: string;
  slug: string;
  title: string;
  category: Category;
  collections: string[];
  price: number;
  salePrice?: number;
  description: string;
  details: string[];
  images: string[]; // photo ids (Unsplash for the demo)
  alt: string;
  sizes: string[];
  colours: { name: string; hex: string }[];
  stock: Record<string, number>; // by size
  lowStock: number;
  isNew?: boolean;
  featured?: boolean;
  publishedAt: string;
};

export const img = (id: string, w = 900, h?: number) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}${h ? `&h=${h}` : ""}&q=72`;

export const srcSet = (id: string, ratio = 1.25) =>
  [400, 640, 900, 1200]
    .map((w) => `${img(id, w, Math.round(w * ratio))} ${w}w`)
    .join(", ");

const W = ["XS", "S", "M", "L", "XL"];
const M = ["S", "M", "L", "XL", "XXL"];
const ONE = ["One size"];

const p = (x: Omit<Product, "slug" | "lowStock"> & { lowStock?: number }): Product => ({
  lowStock: 3,
  ...x,
  slug: x.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""),
});

export const products: Product[] = [
  // ── WOMEN ──────────────────────────────────────────────
  p({
    id: "kgf-w-001", sku: "KGF-W-RDV-01", title: "Rouge Column Dress", category: "women",
    collections: ["new-season", "evening"], price: 48500,
    description: "A clean column silhouette cut to skim the body, finished with a soft square neckline. Made for dinners, owambe after-parties and every room you plan to own.",
    details: ["Mid-weight stretch crepe", "Concealed back zip", "Fully lined", "Model wears size S"],
    images: ["photo-1709810529099-0ce6102692df", "photo-1531123414780-f74242c2b052"],
    alt: "Woman with an afro in a red look against a red backdrop",
    sizes: W, colours: [{ name: "Rouge", hex: "#B3261E" }, { name: "Noir", hex: "#151515" }],
    stock: { XS: 2, S: 6, M: 8, L: 4, XL: 0 }, isNew: true, featured: true, publishedAt: "2026-12-10",
  }),
  p({
    id: "kgf-w-002", sku: "KGF-W-PNB-02", title: "Pinstripe Power Blazer", category: "women",
    collections: ["workwear", "new-season"], price: 56000,
    description: "Sharp shoulders, a nipped waist and fine pinstripes. Wear it buttoned as a dress or open over denim on weekends.",
    details: ["Structured shoulder", "Single-button closure", "Two flap pockets", "Dry clean"],
    images: ["photo-1613876214872-a73df2a1b8bc", "photo-1563132337-f159f484226c"],
    alt: "Woman in a black and white pinstripe blazer",
    sizes: W, colours: [{ name: "Ink stripe", hex: "#1d1d1d" }],
    stock: { XS: 3, S: 5, M: 2, L: 6, XL: 3 }, isNew: true, featured: true, publishedAt: "2026-12-09",
  }),
  p({
    id: "kgf-w-003", sku: "KGF-W-TGB-03", title: "Tangerine Tailored Blazer", category: "women",
    collections: ["workwear"], price: 52000, salePrice: 44500,
    description: "A statement colour that still reads polished. Relaxed through the body with a long lapel line.",
    details: ["Soft tailoring", "Half lined", "Relaxed fit — size down for a sharper line"],
    images: ["photo-1563132337-f159f484226c", "photo-1613876214872-a73df2a1b8bc"],
    alt: "Woman in an orange blazer standing",
    sizes: W, colours: [{ name: "Tangerine", hex: "#E86A25" }, { name: "Ivory", hex: "#EDE6D6" }],
    stock: { XS: 1, S: 2, M: 4, L: 2, XL: 1 }, featured: true, publishedAt: "2026-11-21",
  }),
  p({
    id: "kgf-w-004", sku: "KGF-W-NHD-04", title: "Noir Brim & Slip Set", category: "women",
    collections: ["evening"], price: 61000,
    description: "A fluid slip dress styled with a wide-brim hat. Effortless, a little dramatic, entirely KGF.",
    details: ["Bias-cut satin", "Adjustable straps", "Hat sold separately in store"],
    images: ["photo-1634826260499-7d97a6049913", "photo-1568782517100-09bf22d88c2d"],
    alt: "Woman wearing a black hat and black dress",
    sizes: W, colours: [{ name: "Noir", hex: "#151515" }],
    stock: { XS: 0, S: 3, M: 3, L: 2, XL: 0 }, isNew: true, publishedAt: "2026-12-07",
  }),
  p({
    id: "kgf-w-005", sku: "KGF-W-PDS-05", title: "Polka Sundress", category: "women",
    collections: ["weekend"], price: 34500,
    description: "Playful polka dots on a breezy strappy dress. Pairs with flats for brunch and heels for later.",
    details: ["Lightweight woven", "Tie-back straps", "Midi length"],
    images: ["photo-1594737996820-af7654631790", "photo-1606596556957-f6566cc865a9"],
    alt: "Woman in a black and white polka dot dress",
    sizes: W, colours: [{ name: "Monochrome dot", hex: "#222" }],
    stock: { XS: 4, S: 7, M: 7, L: 5, XL: 2 }, publishedAt: "2026-11-14",
  }),
  p({
    id: "kgf-w-006", sku: "KGF-W-IWS-06", title: "Ivory Wide-Leg Suit", category: "women",
    collections: ["workwear", "new-season"], price: 68000,
    description: "An all-ivory two-piece with a fluid wide leg. Clean, bright and impossible to ignore.",
    details: ["Two-piece set", "High-rise trouser", "Pressed front crease"],
    images: ["photo-1619086303291-0ef7699e4b31", "photo-1493655161922-ef98929de9d8"],
    alt: "Woman in a white long sleeve top and white trousers on a road",
    sizes: W, colours: [{ name: "Ivory", hex: "#F2EEE3" }],
    stock: { XS: 2, S: 4, M: 5, L: 3, XL: 2 }, isNew: true, featured: true, publishedAt: "2026-12-11",
  }),
  p({
    id: "kgf-w-007", sku: "KGF-W-FMD-07", title: "Florence Midi Dress", category: "women",
    collections: ["weekend"], price: 39000,
    description: "Red-and-white florals on a flattering midi. Light enough for Owerri afternoons.",
    details: ["Soft viscose", "Fitted bodice", "Side pockets"],
    images: ["photo-1625646741211-711bdd65c570", "photo-1709809081557-78f803ce93a0"],
    alt: "Woman in a red and white floral dress",
    sizes: W, colours: [{ name: "Red floral", hex: "#C33B3B" }],
    stock: { XS: 3, S: 5, M: 4, L: 4, XL: 1 }, publishedAt: "2026-11-02",
  }),
  p({
    id: "kgf-w-008", sku: "KGF-W-SNS-08", title: "Sunlit Hat & Dress", category: "women",
    collections: ["weekend", "new-season"], price: 42500,
    description: "A colour-pop dress made for daylight, styled with a soft structured hat.",
    details: ["Cotton blend", "A-line skirt", "Hat available in store"],
    images: ["photo-1696962678565-bee84e6b9cb6", "photo-1709809081557-78f803ce93a0"],
    alt: "Woman in a dress and hat against a yellow wall",
    sizes: W, colours: [{ name: "Sun", hex: "#E3B23C" }, { name: "Sky", hex: "#8DB6D9" }],
    stock: { XS: 1, S: 2, M: 2, L: 1, XL: 0 }, isNew: true, publishedAt: "2026-12-05",
  }),
  p({
    id: "kgf-w-009", sku: "KGF-W-PRP-09", title: "Print Bench Dress", category: "women",
    collections: ["weekend"], price: 37500,
    description: "Bold African-inspired print in an easy shape. Throw it on and go.",
    details: ["Printed cotton", "Relaxed fit", "Hand wash"],
    images: ["photo-1709809081557-78f803ce93a0", "photo-1768212565426-58b089b6386d"],
    alt: "Woman in a colourful dress sitting on a bench",
    sizes: W, colours: [{ name: "Multi", hex: "#2F7D5B" }],
    stock: { XS: 2, S: 3, M: 5, L: 3, XL: 2 }, publishedAt: "2026-10-28",
  }),
  p({
    id: "kgf-w-010", sku: "KGF-W-STS-10", title: "Stripe Lounge Shirt", category: "women",
    collections: ["weekend"], price: 24500,
    description: "A crisp stripe in a relaxed cut. Tuck it, knot it or wear it open over a slip.",
    details: ["100% cotton", "Dropped shoulder", "Mother-of-pearl buttons"],
    images: ["photo-1606596556957-f6566cc865a9", "photo-1594737996820-af7654631790"],
    alt: "Woman in a black and white striped shirt sitting on a wicker chair",
    sizes: W, colours: [{ name: "Black stripe", hex: "#151515" }],
    stock: { XS: 5, S: 6, M: 6, L: 4, XL: 3 }, publishedAt: "2026-10-15",
  }),

  // ── MEN ────────────────────────────────────────────────
  p({
    id: "kgf-m-001", sku: "KGF-M-CWS-01", title: "Crisp White Shirt & Trouser", category: "men",
    collections: ["new-season", "workwear"], price: 45000,
    description: "The foundation of a good wardrobe, cut properly. Clean white shirt with a tapered black trouser.",
    details: ["Two-piece look", "Cotton poplin shirt", "Tapered wool-blend trouser"],
    images: ["photo-1617244145995-f79f45448c5c", "photo-1614890085618-0e1054da74f8"],
    alt: "Man in a white dress shirt and black trousers on a sidewalk",
    sizes: M, colours: [{ name: "White / Black", hex: "#FFFFFF" }],
    stock: { S: 3, M: 6, L: 6, XL: 4, XXL: 2 }, isNew: true, featured: true, publishedAt: "2026-12-12",
  }),
  p({
    id: "kgf-m-002", sku: "KGF-M-BSJ-02", title: "Night Bomber Jacket", category: "men",
    collections: ["new-season", "evening"], price: 58000,
    description: "A clean black bomber with a matte finish. Light enough for harmattan evenings.",
    details: ["Ribbed cuffs and hem", "Two-way zip", "Inner pocket"],
    images: ["photo-1596389662344-80f794f1ca99", "photo-1584119164246-461d43e9bab3"],
    alt: "Man in a black jacket and black trousers sitting on a bench",
    sizes: M, colours: [{ name: "Black", hex: "#151515" }, { name: "Olive", hex: "#4A5233" }],
    stock: { S: 2, M: 4, L: 1, XL: 2, XXL: 0 }, isNew: true, featured: true, publishedAt: "2026-12-08",
  }),
  p({
    id: "kgf-m-003", sku: "KGF-M-BTN-03", title: "Black Rib Turtleneck", category: "men",
    collections: ["evening"], price: 27500,
    description: "Fine-rib knit turtleneck that layers under blazers or stands alone.",
    details: ["Cotton-rich knit", "Slim fit", "Machine wash cold"],
    images: ["photo-1584119164246-461d43e9bab3", "photo-1569098446737-c22abf95abf7"],
    alt: "Man in a black turtleneck sweater",
    sizes: M, colours: [{ name: "Black", hex: "#151515" }, { name: "Camel", hex: "#B08A5A" }],
    stock: { S: 5, M: 8, L: 8, XL: 5, XXL: 3 }, publishedAt: "2026-11-19",
  }),
  p({
    id: "kgf-m-004", sku: "KGF-M-GCT-04", title: "Gold Chain Crew Tee", category: "men",
    collections: ["weekend"], price: 18500,
    description: "Heavyweight crew tee in an earthy brown. Styled with our gold chain for the full look.",
    details: ["240gsm cotton", "Boxy fit", "Chain sold in Accessories"],
    images: ["photo-1614274300320-f8d5002cf6e9", "photo-1567898551277-e20520e859e7"],
    alt: "Man in a brown crew neck shirt wearing a gold necklace",
    sizes: M, colours: [{ name: "Cocoa", hex: "#6B4A35" }, { name: "Bone", hex: "#E8E0D0" }],
    stock: { S: 6, M: 10, L: 9, XL: 6, XXL: 4 }, publishedAt: "2026-11-05",
  }),
  p({
    id: "kgf-m-005", sku: "KGF-M-BLM-05", title: "Bloom Suit Jacket", category: "men",
    collections: ["evening", "new-season"], price: 74000,
    description: "Pink and black florals on a sharp single-breasted jacket. For the man who doesn't do quiet entrances.",
    details: ["Jacquard weave", "Peak lapel", "Matching trouser on request"],
    images: ["photo-1530884698386-d42ad3199b1f", "photo-1764593008195-87ca871d72bd"],
    alt: "Pink and black floral suit jacket",
    sizes: M, colours: [{ name: "Bloom", hex: "#D46A8A" }],
    stock: { S: 1, M: 2, L: 2, XL: 1, XXL: 0 }, isNew: true, featured: true, publishedAt: "2026-12-06",
  }),
  p({
    id: "kgf-m-006", sku: "KGF-M-WPL-06", title: "White Knit Polo", category: "men",
    collections: ["weekend", "workwear"], price: 22000,
    description: "A textured knit polo that works with chinos, denim or tailoring.",
    details: ["Cotton knit", "Three-button placket", "Regular fit"],
    images: ["photo-1614890085618-0e1054da74f8", "photo-1614890094520-7b8dd0ec56d2"],
    alt: "Man in a white polo shirt and black trousers beside a white wall",
    sizes: M, colours: [{ name: "White", hex: "#FFFFFF" }, { name: "Black", hex: "#151515" }],
    stock: { S: 4, M: 6, L: 6, XL: 3, XXL: 2 }, publishedAt: "2026-10-30",
  }),
  p({
    id: "kgf-m-007", sku: "KGF-M-BVS-07", title: "Puffer Gilet", category: "men",
    collections: ["new-season"], price: 39500,
    description: "Colour-blocked puffer gilet for cooler mornings and travel days.",
    details: ["Water-resistant shell", "Lightweight fill", "Zip pockets"],
    images: ["photo-1556940114-7e0900e48a86", "photo-1596389662344-80f794f1ca99"],
    alt: "Green and blue button-up puffer vest",
    sizes: M, colours: [{ name: "Forest / Cobalt", hex: "#2E5E4E" }],
    stock: { S: 0, M: 2, L: 3, XL: 1, XXL: 0 }, isNew: true, publishedAt: "2026-12-03",
  }),
  p({
    id: "kgf-m-008", sku: "KGF-M-BRS-08", title: "Brown Weekender Suit", category: "men",
    collections: ["workwear"], price: 82000,
    description: "A warm brown suit with a soft shoulder — wedding guest, office, or Sunday best.",
    details: ["Two-piece suit", "Half-canvas jacket", "Flat-front trouser"],
    images: ["photo-1505022610485-0249ba5b3675", "photo-1517938889432-a2ac9241a486"],
    alt: "Man in a brown suit jacket carrying a brown backpack",
    sizes: M, colours: [{ name: "Tobacco", hex: "#7A5332" }],
    stock: { S: 1, M: 3, L: 3, XL: 2, XXL: 1 }, featured: true, publishedAt: "2026-11-24",
  }),
  p({
    id: "kgf-m-009", sku: "KGF-M-GSS-09", title: "Slate Grey Suit", category: "men",
    collections: ["workwear", "evening"], price: 79000,
    description: "Modern slim-cut grey suit that moves from boardroom to evening with a change of shoe.",
    details: ["Two-piece suit", "Notch lapel", "Slim fit"],
    images: ["photo-1630173250799-2813d34ed14b", "photo-1630667208073-82d53b1db540"],
    alt: "Man in a grey suit jacket and black trousers beside a white wall",
    sizes: M, colours: [{ name: "Slate", hex: "#6E737A" }],
    stock: { S: 2, M: 4, L: 3, XL: 2, XXL: 1 }, publishedAt: "2026-11-10",
  }),
  p({
    id: "kgf-m-010", sku: "KGF-M-SUN-10", title: "Sunday Yellow Shirt", category: "men",
    collections: ["weekend"], price: 21500,
    description: "Bright, breathable and made for the weekend.",
    details: ["Linen blend", "Camp collar", "Relaxed fit"],
    images: ["photo-1567898551277-e20520e859e7", "photo-1614274300320-f8d5002cf6e9"],
    alt: "Man in a yellow top",
    sizes: M, colours: [{ name: "Marigold", hex: "#E9B630" }],
    stock: { S: 3, M: 5, L: 5, XL: 2, XXL: 1 }, publishedAt: "2026-10-20",
  }),

  // ── ACCESSORIES ────────────────────────────────────────
  p({
    id: "kgf-a-001", sku: "KGF-A-GMW-01", title: "Gold Milanese Watch", category: "accessories",
    collections: ["new-season", "gifting"], price: 46000,
    description: "A round white dial on a gold Milanese mesh strap. Quietly expensive.",
    details: ["Quartz movement", "Adjustable mesh strap", "Gift box included"],
    images: ["photo-1576053139778-7e32f2ae3cfd", "photo-1589363358751-ab05797e5629"],
    alt: "Round white and gold analog watch with a gold Milanese band",
    sizes: ONE, colours: [{ name: "Gold", hex: "#C9A54C" }],
    stock: { "One size": 6 }, isNew: true, featured: true, publishedAt: "2026-12-10",
  }),
  p({
    id: "kgf-a-002", sku: "KGF-A-GJS-02", title: "Gold & Silver Jewellery Edit", category: "accessories",
    collections: ["gifting"], price: 29500,
    description: "Layering necklaces, hoops and rings in mixed metals — build your own stack.",
    details: ["Mixed-metal set", "Tarnish-resistant finish", "Comes boxed"],
    images: ["photo-1606760227091-3dd870d97f1d", "photo-1775135946288-ab8f63edff52"],
    alt: "Collection of gold and silver jewellery",
    sizes: ONE, colours: [{ name: "Mixed metal", hex: "#B9B9B9" }],
    stock: { "One size": 12 }, featured: true, publishedAt: "2026-11-28",
  }),
  p({
    id: "kgf-a-003", sku: "KGF-A-GCB-03", title: "Stone Crossbody Bag", category: "accessories",
    collections: ["new-season"], price: 38500,
    description: "Compact grey leather crossbody with room for the essentials.",
    details: ["Genuine leather", "Adjustable strap", "Magnetic closure"],
    images: ["photo-1559563458-527698bf5295", "photo-1511556820780-d912e42b4980"],
    alt: "Grey leather crossbody bag",
    sizes: ONE, colours: [{ name: "Stone", hex: "#9A9890" }, { name: "Black", hex: "#151515" }],
    stock: { "One size": 2 }, isNew: true, publishedAt: "2026-12-04",
  }),
  p({
    id: "kgf-a-004", sku: "KGF-A-BFS-04", title: "Black Frame Sunglasses", category: "accessories",
    collections: ["weekend"], price: 16500,
    description: "Bold black frames with UV400 lenses.",
    details: ["UV400 protection", "Acetate frame", "Case included"],
    images: ["photo-1612902457652-33aff0a641fa", "photo-1492707892479-7bc8d5a4ee93"],
    alt: "Black framed sunglasses on a textile",
    sizes: ONE, colours: [{ name: "Black", hex: "#151515" }],
    stock: { "One size": 15 }, publishedAt: "2026-11-01",
  }),
  p({
    id: "kgf-a-005", sku: "KGF-A-MHB-05", title: "Metallic Evening Bag", category: "accessories",
    collections: ["evening", "gifting"], price: 33000,
    description: "A soft metallic handbag that catches every light in the room.",
    details: ["Metallic faux leather", "Detachable chain", "Fabric lined"],
    images: ["photo-1589363358751-ab05797e5629", "photo-1576053139778-7e32f2ae3cfd"],
    alt: "Metallic handbag and a rose gold watch on a beige trench coat",
    sizes: ONE, colours: [{ name: "Champagne", hex: "#D8C3A0" }],
    stock: { "One size": 0 }, publishedAt: "2026-11-15",
  }),
  p({
    id: "kgf-a-006", sku: "KGF-A-DES-06", title: "Diamond-Cut Stud Earrings", category: "accessories",
    collections: ["gifting", "evening"], price: 19500,
    description: "Small, bright and everyday — diamond-cut crystal studs.",
    details: ["Crystal studs", "Hypoallergenic posts", "Gift pouch"],
    images: ["photo-1552793084-49132af00ff1", "photo-1775135946288-ab8f63edff52"],
    alt: "Woman wearing diamond earrings",
    sizes: ONE, colours: [{ name: "Silver", hex: "#C9CCD1" }],
    stock: { "One size": 9 }, publishedAt: "2026-10-25",
  }),
  p({
    id: "kgf-a-007", sku: "KGF-A-PEB-07", title: "Pearl & Gold Earring Box", category: "accessories",
    collections: ["gifting", "new-season"], price: 27500,
    description: "A curated box of pearl and gold earrings — the easiest gift in the boutique.",
    details: ["Six pairs", "Gold-tone and faux pearl", "Presentation box"],
    images: ["photo-1775135946288-ab8f63edff52", "photo-1606760227091-3dd870d97f1d"],
    alt: "Jewellery box filled with gold and pearl earrings",
    sizes: ONE, colours: [{ name: "Gold / Pearl", hex: "#E8DDC4" }],
    stock: { "One size": 4 }, isNew: true, publishedAt: "2026-12-02",
  }),
  p({
    id: "kgf-a-008", sku: "KGF-A-WKE-08", title: "Weekend Essentials Set", category: "accessories",
    collections: ["weekend"], price: 54000,
    description: "Bag, sunglasses and sneakers styled together — or pick them up separately in store.",
    details: ["Three-piece edit", "Bag: faux leather", "Ask on WhatsApp for sneaker sizes"],
    images: ["photo-1511556820780-d912e42b4980", "photo-1492707892479-7bc8d5a4ee93"],
    alt: "Bag, sneakers and sunglasses on a beige surface",
    sizes: ONE, colours: [{ name: "Neutral", hex: "#D9CBB4" }],
    stock: { "One size": 3 }, publishedAt: "2026-11-08",
  }),
];

export const collections: Record<string, string> = {
  "new-season": "New Season",
  evening: "Evening",
  workwear: "Workwear",
  weekend: "Weekend",
  gifting: "Gifting",
};

export const categoryMeta: Record<Category, { title: string; lede: string; hero: string; video?: string; videoMobile?: string }> = {
  women: {
    title: "Women",
    lede: "Dresses, tailoring and weekend pieces chosen for presence.",
    hero: "photo-1709810529099-0ce6102692df",
    video: "https://videos.pexels.com/video-files/8313512/8313512-hd_1920_1080_30fps.mp4",
    videoMobile: "https://videos.pexels.com/video-files/20738569/20738569-hd_720_1280_30fps.mp4",
  },
  men: {
    title: "Men",
    lede: "Clean shirts, sharp suits and easy weekend layers.",
    hero: "photo-1617244145995-f79f45448c5c",
    video: "https://videos.pexels.com/video-files/9120315/9120315-hd_2048_1080_25fps.mp4",
    videoMobile: "https://videos.pexels.com/video-files/10160474/10160474-hd_720_1366_25fps.mp4",
  },
  accessories: {
    title: "Accessories",
    lede: "Watches, jewellery, bags and the finishing touches.",
    hero: "photo-1606760227091-3dd870d97f1d",
    video: "https://videos.pexels.com/video-files/37691756/15981149_1920_1080_25fps.mp4",
  },
};

export const totalStock = (p: Product) =>
  Object.values(p.stock).reduce((a, b) => a + b, 0);

export type StockState = "in" | "low" | "out";
export const stockState = (p: Product, size?: string): StockState => {
  const n = size ? p.stock[size] ?? 0 : totalStock(p);
  if (n <= 0) return "out";
  if (n <= p.lowStock) return "low";
  return "in";
};

export const priceOf = (p: Product) => p.salePrice ?? p.price;

export const bySlug = (slug: string) => products.find((x) => x.slug === slug);

export const related = (p: Product, n = 4) =>
  products
    .filter((x) => x.id !== p.id)
    .map((x) => ({
      x,
      s:
        (x.category === p.category ? 2 : 0) +
        x.collections.filter((c) => p.collections.includes(c)).length,
    }))
    .sort((a, b) => b.s - a.s)
    .slice(0, n)
    .map((r) => r.x);

export const newArrivals = () =>
  products
    .filter((x) => x.isNew)
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
