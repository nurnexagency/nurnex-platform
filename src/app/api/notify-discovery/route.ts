import { NextResponse } from "next/server";

export const runtime = "nodejs";

type Body = {
  name?: string;
  company?: string;
  preferred_time?: string;
  contact?: string;
};

export async function POST(req: Request) {
  const accessKey =
    process.env.WEB3FORMS_ACCESS_KEY || process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;
  if (!accessKey) {
    return NextResponse.json({ ok: false, error: "missing_access_key" }, { status: 500 });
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
  const contact = String(body.contact || "").trim();

  if (!name || !company || !preferred_time) {
    return NextResponse.json({ ok: false, error: "missing_fields" }, { status: 400 });
  }

  const payload: Record<string, string> = {
    access_key: accessKey,
    subject: "Nurnex discovery call request",
    from_name: "nurnex.com /schedule",
    name,
    company,
    preferred_time,
    contact,
  };
  if (contact.includes("@")) payload.email = contact;

  try {
    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        "User-Agent": "NurnexSchedule/1.0",
        Origin: "https://nurnex.com",
        Referer: "https://nurnex.com/schedule",
      },
      body: JSON.stringify(payload),
    });
    const data = (await res.json().catch(() => null)) as { success?: boolean; message?: string } | null;
    if (!res.ok || !data?.success) {
      return NextResponse.json(
        { ok: false, error: data?.message || `web3forms_${res.status}` },
        { status: 502 }
      );
    }
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false, error: "web3forms_unreachable" }, { status: 502 });
  }
}
