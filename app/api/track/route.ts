// Receives storefront events. Once Supabase is connected these are inserted
// into the `events` table that powers the admin analytics dashboard.
export async function POST(req: Request) {
  try {
    const body = await req.json();
    if (typeof body?.event !== "string") return new Response(null, { status: 400 });
    // TODO(supabase): insert into events
    return new Response(null, { status: 204 });
  } catch {
    return new Response(null, { status: 400 });
  }
}
