// Server-side payment verification (brief §7, §19). The secret key never reaches the browser.
export async function GET(req: Request) {
  const ref = new URL(req.url).searchParams.get("reference");
  const key = process.env.PAYSTACK_SECRET_KEY;
  if (!ref || !key) return Response.json({ status: "unverified" }, { status: 400 });
  const r = await fetch(`https://api.paystack.co/transaction/verify/${encodeURIComponent(ref)}`, {
    headers: { Authorization: `Bearer ${key}` },
    cache: "no-store",
  });
  const j = await r.json();
  return Response.json({ status: j?.data?.status ?? "failed", amount: j?.data?.amount ?? 0, reference: ref });
}
