"use client";

import { useState } from "react";
import { ChevronRight } from "lucide-react";
import { site } from "@/data/site";
import { services } from "@/data/services";

const OPTIONS = [...services.map((s) => s.title), "Not sure yet"];

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const message = String(data.get("message") || "").trim();
    if (!name || !email || !message) {
      setError("Please fill in your name, email and a short message.");
      return;
    }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      setError("That email address doesn’t look right.");
      return;
    }
    setError("");
    setStatus("sending");

    // Set NEXT_PUBLIC_CONTACT_ENDPOINT (e.g. Formspree) to send directly.
    // Without it, the message opens in the visitor's email app instead of faking success.
    const endpoint = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT || "";
    if (!endpoint || endpoint.includes("[your-form-id]")) {
      const subject = encodeURIComponent(`Project enquiry from ${name}`);
      const body = encodeURIComponent(
        `${message}\n\n—\nName: ${name}\nEmail: ${email}\nCompany: ${data.get("company") || "—"}\nInterested in: ${data.get("service") || "—"}`
      );
      window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
      setStatus("idle");
      setError(`Your message opened in your email app. If nothing happened, email ${site.email} directly.`);
      return;
    }

    try {
      const res = await fetch(endpoint, { method: "POST", headers: { Accept: "application/json" }, body: data });
      if (!res.ok) throw new Error("send failed");
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
      setError(`Something went wrong. Please email ${site.email} directly.`);
    }
  }

  const input =
    "w-full rounded-[4px] border border-line bg-white px-4 py-3 text-[15px] text-ink placeholder:text-muted/80 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/15";
  const label = "mb-1.5 block text-[12px] font-bold uppercase tracking-[0.06em] text-ink/80";

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4" aria-label="Contact form">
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
      <button type="submit" disabled={status === "sending"} className="btn btn-go w-full disabled:opacity-60 sm:w-auto">
        {status === "sending" ? "Sending…" : "Send message"} <ChevronRight size={15} aria-hidden />
      </button>
    </form>
  );
}
