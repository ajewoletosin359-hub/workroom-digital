"use client";

import { useRef, useState } from "react";
import { CalendarDays, ChevronRight, MessageCircle } from "lucide-react";
import { site } from "@/data/site";
import { services } from "@/data/services";

const OPTIONS = [...services.map((s) => s.title), "Not sure yet"];

/* Email delivery: FormSubmit (formsubmit.co) forwards each message to site.email, no account needed.
   The very first message triggers a one-time "Activate form" email to that inbox. */
const EMAIL_ENDPOINT = `https://formsubmit.co/ajax/${site.email}`;

/** WhatsApp number in international format, digits only, taken from site.whatsapp. */
const WHATSAPP_NUMBER = site.whatsapp.replace(/\D/g, "");

type Fields = { name: string; email: string; company: string; service: string; message: string };

export default function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");

  function read(): Fields {
    const data = new FormData(formRef.current!);
    const get = (k: string) => String(data.get(k) || "").trim();
    return { name: get("name"), email: get("email"), company: get("company"), service: get("service"), message: get("message") };
  }

  function validate(f: Fields, needEmail: boolean): boolean {
    if (!f.name || !f.message || (needEmail && !f.email)) {
      setError(needEmail ? "Please fill in your name, email and a short message." : "Please fill in your name and a short message.");
      return false;
    }
    if (f.email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.email)) {
      setError("That email address doesn’t look right.");
      return false;
    }
    setError("");
    return true;
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = read();
    if (!validate(f, true)) return;
    setStatus("sending");
    try {
      const res = await fetch(EMAIL_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: f.name,
          email: f.email,
          company: f.company || "—",
          "interested in": f.service,
          message: f.message,
          _subject: `New project enquiry from ${f.name}`,
          _template: "table",
          _honey: String(new FormData(formRef.current!).get("_honey") || ""),
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || String(json.success) !== "true") throw new Error(json.message || "send failed");
      formRef.current?.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
      setError(`Something went wrong sending your message. Please use WhatsApp or email ${site.email} directly.`);
    }
  }

  function sendWhatsApp() {
    const f = read();
    if (!validate(f, false)) return;
    const lines = [
      `Hi Samuel, I'm ${f.name}${f.company ? ` from ${f.company}` : ""}.`,
      `Interested in: ${f.service}`,
      "",
      f.message,
      ...(f.email ? ["", `Email: ${f.email}`] : []),
    ];
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`, "_blank", "noopener,noreferrer");
  }

  const input =
    "w-full rounded-[4px] border border-line bg-white px-4 py-3 text-[15px] text-ink placeholder:text-muted/80 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/15";
  const label = "mb-1.5 block text-[12px] font-bold uppercase tracking-[0.06em] text-ink/80";

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="space-y-4" aria-label="Contact form">
      {/* Spam trap: hidden from people, filled in by bots */}
      <input type="text" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={label}>Name *</label>
          <input id="name" name="name" autoComplete="name" required placeholder="Your name" className={input} />
        </div>
        <div>
          <label htmlFor="email" className={label}>Email *</label>
          <input id="email" name="email" type="email" autoComplete="email" required placeholder="you@company.com" className={input} />
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="company" className={label}>Company</label>
          <input id="company" name="company" autoComplete="organization" placeholder="Optional" className={input} />
        </div>
        <div>
          <label htmlFor="service" className={label}>Interested in</label>
          <select id="service" name="service" defaultValue={OPTIONS[0]} className={input}>
            {OPTIONS.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </div>
      </div>
      <div>
        <label htmlFor="message" className={label}>What should be automated? *</label>
        <textarea
          id="message"
          name="message"
          required
          rows={4}
          placeholder="e.g. We copy every new lead from our website form into a spreadsheet and email them by hand…"
          className={`${input} resize-y leading-relaxed`}
        />
      </div>
      {status === "sent" ? (
        <p role="status" className="rounded-[4px] bg-go/10 px-4 py-3 text-sm font-medium text-go-dark">
          Message sent. Thank you! I&rsquo;ll get back to you within two working days.
        </p>
      ) : null}
      {error ? (
        <p role="alert" className="rounded-[4px] bg-amber-50 px-4 py-3 text-sm text-amber-800">
          {error}
        </p>
      ) : null}
      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <button type="submit" disabled={status === "sending"} className="btn btn-go w-full disabled:opacity-60 sm:w-auto">
          {status === "sending" ? "Sending…" : "Send by email"} <ChevronRight size={15} aria-hidden />
        </button>
        <button type="button" onClick={sendWhatsApp} className="btn btn-brand w-full sm:w-auto">
          <MessageCircle size={15} aria-hidden /> Send on WhatsApp
        </button>
        <a href={site.calendarUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost w-full sm:w-auto">
          <CalendarDays size={15} aria-hidden /> Book a call
        </a>
      </div>
    </form>
  );
}
