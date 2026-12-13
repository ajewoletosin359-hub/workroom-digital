import { Mail, MessageCircle, CalendarDays } from "lucide-react";
import { site } from "@/data/site";
import ContactForm from "./ContactForm";

export default function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="scroll-mt-20 bg-white">
      <div className="container-site py-20 md:py-24">
        <div className="band-gradient relative overflow-hidden rounded-card px-6 py-10 text-white shadow-lift md:px-12 md:py-14">
          {/* Decorative slanted shapes */}
          <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rotate-[25deg] rounded-[40px] bg-white/[0.07]" />
          <div aria-hidden="true" className="pointer-events-none absolute -bottom-32 right-40 h-72 w-72 rotate-[25deg] rounded-[40px] bg-white/[0.05]" />

          <div className="relative grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
            <div>
              <span className="grid h-12 w-12 place-items-center rounded-full bg-white/15">
                <Mail size={22} aria-hidden />
              </span>
              <h2 id="contact-heading" className="mt-6 text-[clamp(1.8rem,3.5vw,2.5rem)] font-extrabold leading-tight">
                Let&rsquo;s automate something.
              </h2>
              <p className="mt-4 max-w-md text-[16px] leading-relaxed text-white/85">
                Tell me what&rsquo;s eating your team&rsquo;s time. You&rsquo;ll get an honest answer on
                whether it can be automated, and what it would take.
              </p>
              <div className="mt-8 space-y-3 text-[15px]">
                <a href={`mailto:${site.email}`} className="flex items-center gap-3 font-semibold hover:underline">
                  <Mail size={18} aria-hidden /> {site.email}
                </a>
                <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 font-semibold hover:underline">
                  <MessageCircle size={18} aria-hidden /> {site.whatsappLabel} (WhatsApp)
                </a>
                <a href={site.calendarUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 font-semibold hover:underline">
                  <CalendarDays size={18} aria-hidden /> Book a 30-minute call
                </a>
              </div>
            </div>

            <div className="rounded-card bg-white p-6 text-ink shadow-card md:p-8">
              <ContactForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
