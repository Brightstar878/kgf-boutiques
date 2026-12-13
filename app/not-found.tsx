import Link from "next/link";
export default function NotFound() {
  return (
    <section className="flex min-h-[80vh] flex-col items-center justify-center px-5 text-center">
      <p className="display text-[30vw] md:text-[16vw] leading-none">404</p>
      <p className="mt-2 text-mute">This page has left the rail.</p>
      <Link href="/shop" className="mt-8 rounded-full bg-ink px-6 py-3 text-sm text-ivory hover:bg-lime hover:text-ink transition-colors">Back to the shop</Link>
    </section>
  );
}
