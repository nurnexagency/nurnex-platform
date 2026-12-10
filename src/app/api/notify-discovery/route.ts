import { NextResponse } from "next/server";

export const runtime = "nodejs";

type Body = {
  name?: string;
  company?: string;
  preferred_time?: string;
  contact?: string;
};

export async function POST(req: Request) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ ok: false, error: "missing_resend_key" }, { status: 500 });
  }

  let body: Body;
  try {
    body = (await req.json()) as Body;
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }

  const name = String(body.name || "").trim();
  const company = String(body.company || "").trim();
  const preferred_time = String(body.preferred_time || "").trim();
  const contact = String(body.contact || "").trim() || "—";

  if (!name || !company || !preferred_time) {
    return NextResponse.json({ ok: false, error: "missing_fields" }, { status: 400 });
  }

  const text = [
    "New discovery call request from nurnex.com/schedule",
    "",
    `Name: ${name}`,
    `Company: ${company}`,
    `Preferred time: ${preferred_time}`,
    `Contact: ${contact}`,
  ].join("\n");

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        // Resend onboarding sender until nurnex.com domain is verified.
        from: ["onboarding@", "resend.dev"].join(""),
        to: [["consulting@", "nurnex.com"].join("")],
        subject: `Discovery call: ${name} · ${company}`,
        text,
      }),
    });
    const data = (await res.json().catch(() => null)) as { id?: string; message?: string } | null;
    if (!res.ok) {
      return NextResponse.json(
        { ok: false, error: data?.message || `resend_${res.status}` },
        { status: 502 }
      );
    }
    return NextResponse.json({ ok: true, id: data?.id });
  } catch {
    return NextResponse.json({ ok: false, error: "resend_unreachable" }, { status: 502 });
  }
}
