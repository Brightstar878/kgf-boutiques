import type { Metadata } from "next";
import Confirmation from "./Confirmation";
export const metadata: Metadata = { title: "Order confirmed", robots: { index: false } };
export default async function Page({ params }: { params: Promise<{ ref: string }> }) {
  const { ref } = await params;
  return <Confirmation ref_={ref} />;
}
