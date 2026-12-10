"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";

const FORM_NAME = "discovery-call";

const inputClass =
  "w-full bg-ink-navy/60 border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder:text-muted/60 focus:outline-none focus:border-copper/60 focus:ring-1 focus:ring-copper/40 transition-colors";

type Status = "idle" | "sending" | "sent" | "error";

export default function SchedulePage() {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    data.set("form-name", FORM_NAME);
    setStatus("sending");
    try {
      const res = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(data as unknown as Record<string, string>).toString(),
      });
      if (!res.ok) throw new Error(String(res.status));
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
            Three fields. We confirm by email or WhatsApp.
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

                <label className="block">
                  <span className="block text-xs text-muted mb-1.5 tracking-wide">
                    Preferred day &amp; time <span className="text-copper">*</span>
                  </span>
                  <input
                    name="preferred_time"
                    required
                    placeholder="e.g. Tue 16 Dec, 11:00 Dubai"
                    className={inputClass}
                  />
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
