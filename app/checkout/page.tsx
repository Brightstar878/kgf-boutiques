import type { Metadata } from "next";
import CheckoutForm from "./CheckoutForm";

export const metadata: Metadata = { title: "Checkout", robots: { index: false } };

export default function Checkout() {
  return (
    <section className="mx-auto max-w-[1400px] px-5 md:px-10 pt-28 md:pt-36 pb-28">
      <p className="eyebrow mb-4 text-mute">Secure checkout</p>
      <h1 className="display text-6xl md:text-8xl mb-12 md:mb-16">Checkout</h1>
      <CheckoutForm />
    </section>
  );
}
