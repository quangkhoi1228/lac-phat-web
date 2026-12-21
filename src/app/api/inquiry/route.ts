import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = String(body.name || "").trim();
    const email = String(body.email || "").trim();
    const message = String(body.message || "").trim();

    if (!name || !email || !message) {
      return NextResponse.json({ error: "Missing fields" }, { status: 400 });
    }

    // When Convex is connected, wire this to api.inquiries.create via ConvexHttpClient.
    // For now persist to server log so the form works immediately.
    console.info("[inquiry]", {
      name,
      email,
      phone: body.phone,
      company: body.company,
      productSlug: body.productSlug,
      message,
      at: new Date().toISOString(),
    });

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  }
}
