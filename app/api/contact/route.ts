// Contact/enquiry submissions. With Supabase connected they are stored as leads
// and a notification email is sent to the business mailbox (brief §11).
export async function POST(req: Request) {
  try {
    const b = await req.json();
    if (b.company) return Response.json({ ok: true }); // honeypot
    if (!b.name || !b.phone || !b.message) return Response.json({ ok: false }, { status: 400 });
    // TODO(supabase): insert into leads; send notification email
    return Response.json({ ok: true });
  } catch {
    return Response.json({ ok: false }, { status: 400 });
  }
}
