import type { Metadata, Viewport } from "next";
import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";
import "@fontsource-variable/inter-tight";
import "./globals.css";
import { CartProvider } from "@/lib/cart";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import { SmoothScroll, WhatsAppFab } from "@/components/Shell";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://kgf-boutiques.vercel.app"),
  title: { default: "KGF Boutiques — Owerri", template: "%s · KGF Boutiques" },
  description:
    "KGF Boutiques, Owerri. Women's, men's and accessories — shop online, order on WhatsApp, or pick up around IMSU Junction.",
  openGraph: { type: "website", siteName: site.name, locale: "en_NG" },
  robots: { index: false, follow: false }, // demo — flip to true at launch
};

export const viewport: Viewport = { themeColor: "#151515" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-NG">
      <body className="min-h-dvh bg-ivory text-ink">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-lime focus:px-4 focus:py-2">
          Skip to content
        </a>
        <CartProvider>
          <SmoothScroll />
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <CartDrawer />
          <WhatsAppFab />
        </CartProvider>
      </body>
    </html>
  );
}
