"use client";

import { useMemo, useState, type FormEvent } from "react";
import Link from "next/link";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";

const FORM_NAME = "discovery-call";
// Public Web3Forms key (safe in client). Emails consulting@nurnex.com.
const WEB3FORMS_KEY = "b02ddd50-bb27-4696-9163-abbfc7eda7c7";

const inputClass =
  "w-full bg-ink-navy/60 border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder:text-muted/60 focus:outline-none focus:border-copper/60 focus:ring-1 focus:ring-copper/40 transition-colors [color-scheme:dark]";

type Status = "idle" | "sending" | "sent" | "error";

/** Classic form POST avoids fetch/CORS blocks that hit api.web3forms.com. */
function notifyWeb3Forms(fields: Record<string, string>) {
  const iframeName = "nurnex_w3f_frame";
  let iframe = document.querySelector<HTMLIFrameElement>(`iframe[name="${iframeName}"]`);
  if (!iframe) {
    iframe = document.createElement("iframe");
    iframe.name = iframeName;
    iframe.title = "web3forms";
    iframe.style.display = "none";
    document.body.appendChild(iframe);
  }
  const f = document.createElement("form");
  f.method = "POST";
  f.action = "https://api.web3forms.com/submit";
  f.target = iframeName;
  f.style.display = "none";
  for (const [name, value] of Object.entries(fields)) {
    const input = document.createElement("input");
    input.type = "hidden";
    input.name = name;
    input.value = value;
    f.appendChild(input);
  }
  document.body.appendChild(f);
  f.submit();
  f.remove();
}

export default function SchedulePage() {
  const [status, setStatus] = useState<Status>("idle");
  const minDate = useMemo(() => new Date().toISOString().slice(0, 10), []);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const day = String(data.get("preferred_date") || "").trim();
    const clock = String(data.get("preferred_clock") || "").trim();
    const tz = String(data.get("timezone") || "").trim();
    const preferred = `${day} ${clock} ${tz}`.trim();
    data.set("preferred_time", preferred);
    data.set("form-name", FORM_NAME);
    const name = String(data.get("name") || "").trim();
    const company = String(data.get("company") || "").trim();
    const contact = String(data.get("contact") || "").trim();
    setStatus("sending");
    try {
      notifyWeb3Forms({
        access_key: WEB3FORMS_KEY,
        subject: "Nurnex discovery call request",
        from_name: "nurnex.com /schedule",
        name,
        company,
        preferred_time: preferred,
        contact,
        ...(contact.includes("@") ? { email: contact } : {}),
      });
      const netlifyRes = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(data as unknown as Record<string, string>).toString(),
      });
      if (!netlifyRes.ok) throw new Error(String(netlifyRes.status));
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <>
      <SiteHeader />
      <main className="min-h-screen bg-dark-bg pt-28 sm:pt-32 pb-20">
        <div className="max-w-lg mx-auto px-4 sm:px-6">
          <p className="text-copper text-sm tracking-[0.3em] uppercase mb-3 text-center">
            Discovery call
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold text-white text-center mb-3">
            Book a short call
          </h1>
          <p className="text-muted text-sm sm:text-base text-center mb-10 leading-relaxed">
            Pick a day and time. We confirm by email or WhatsApp.
          </p>

          <div className="bg-card-bg border border-white/10 rounded-2xl p-6 sm:p-8">
            {status === "sent" ? (
              <div className="text-center py-8">
                <p className="text-white font-semibold text-lg mb-2">Request received</p>
                <p className="text-muted text-sm mb-6">
                  We will confirm your time shortly.
                </p>
                <Link href="/" className="text-copper text-sm hover:underline">
                  Back to nurnex.com
                </Link>
              </div>
            ) : (
              <form
                name={FORM_NAME}
                method="POST"
                data-netlify="true"
                netlify-honeypot="bot-field"
                onSubmit={onSubmit}
                className="space-y-5"
              >
                <input type="hidden" name="form-name" value={FORM_NAME} />
                <input type="hidden" name="preferred_time" value="" />
                <p className="hidden">
                  <label>
                    Don’t fill this out: <input name="bot-field" />
                  </label>
                </p>

                <label className="block">
                  <span className="block text-xs text-muted mb-1.5 tracking-wide">
                    Your name <span className="text-copper">*</span>
                  </span>
                  <input name="name" required autoComplete="name" className={inputClass} />
                </label>

                <label className="block">
                  <span className="block text-xs text-muted mb-1.5 tracking-wide">
                    Company <span className="text-copper">*</span>
                  </span>
                  <input name="company" required autoComplete="organization" className={inputClass} />
                </label>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="block">
                    <span className="block text-xs text-muted mb-1.5 tracking-wide">
                      Preferred day <span className="text-copper">*</span>
                    </span>
                    <input
                      type="date"
                      name="preferred_date"
                      required
                      min={minDate}
                      className={inputClass}
                    />
                  </label>
                  <label className="block">
                    <span className="block text-xs text-muted mb-1.5 tracking-wide">
                      Preferred time <span className="text-copper">*</span>
                    </span>
                    <input
                      type="time"
                      name="preferred_clock"
                      required
                      step={900}
                      className={inputClass}
                    />
                  </label>
                </div>

                <label className="block">
                  <span className="block text-xs text-muted mb-1.5 tracking-wide">
                    Time zone <span className="text-copper">*</span>
                  </span>
                  <select name="timezone" required defaultValue="Dubai (GST, UTC+4)" className={inputClass}>
                    <option value="Dubai (GST, UTC+4)">Dubai (GST, UTC+4)</option>
                    <option value="Istanbul (TRT, UTC+3)">Istanbul (TRT, UTC+3)</option>
                    <option value="Boston (ET, UTC-5/-4)">Boston (ET)</option>
                    <option value="London (GMT/BST)">London (GMT/BST)</option>
                  </select>
                </label>

                <label className="block">
                  <span className="block text-xs text-muted mb-1.5 tracking-wide">
                    WhatsApp or email (optional)
                  </span>
                  <input
                    name="contact"
                    placeholder="+971 … or you@company.com"
                    className={inputClass}
                  />
                </label>

                {status === "error" && (
                  <p className="text-red-400 text-sm">
                    Something went wrong. Email consulting@nurnex.com or try again.
                  </p>
                )}

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="w-full bg-copper hover:bg-copper/90 disabled:opacity-60 text-white font-medium py-3.5 rounded-lg text-sm tracking-wide transition-colors"
                >
                  {status === "sending" ? "Sending…" : "Request call"}
                </button>
              </form>
            )}
          </div>

          <p className="text-center text-muted text-xs mt-6">
            Or write{" "}
            <a href="mailto:consulting@nurnex.com" className="text-copper hover:underline">
              consulting@nurnex.com
            </a>
          </p>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
