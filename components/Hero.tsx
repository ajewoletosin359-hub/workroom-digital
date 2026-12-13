import Image from "next/image";
import Link from "next/link";
import { ChevronRight, Star, Bot, CalendarDays } from "lucide-react";
import { site } from "@/data/site";
import { services } from "@/data/services";

export default function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-white pt-[68px] shadow-[0_10px_30px_-20px_rgba(22,25,92,0.25)]"
    >
      {/* Soft violet glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[560px]"
        style={{
          background:
            "radial-gradient(45% 60% at 75% 10%, rgba(75,34,214,0.10) 0%, rgba(46,91,255,0.04) 45%, transparent 75%)",
        }}
      />

      <div className="container-site relative grid items-center gap-12 pt-12 md:pt-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10 lg:pt-20">
        {/* Text */}
        <div className="text-center lg:text-left">
          <p className="text-[13px] font-semibold text-body">{site.availability}</p>

          <h1
            id="hero-heading"
            className="mx-auto mt-4 max-w-3xl text-[clamp(2.4rem,5.4vw,4.1rem)] font-extrabold leading-[1.05] tracking-[-0.02em] text-ink lg:mx-0"
          >
            AI automation that gives your team its time back.
          </h1>

          <p className="mt-5 text-[12.5px] font-bold uppercase tracking-[0.16em] text-ink/70">
            {site.name} · {site.role}
          </p>

          <p className="mx-auto mt-5 max-w-xl text-[17px] leading-relaxed text-body lg:mx-0">
            I build AI agents, automated workflows and custom web apps for businesses that are tired of
            doing the same work by hand every week.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
            <Link href="#contact" className="btn btn-brand">
              Start a project <ChevronRight size={15} aria-hidden />
            </Link>
            <a href={site.calendarUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
              <CalendarDays size={15} aria-hidden /> Book a 30-min call
            </a>
          </div>
        </div>

        {/* Portrait */}
        <div className="relative mx-auto w-full max-w-[420px] lg:mr-0">
          {/* Slanted violet panel behind the photo */}
          <div
            aria-hidden="true"
            className="absolute inset-x-6 -bottom-4 top-10 -skew-x-[8deg] rounded-[10px] bg-gradient-to-br from-brand to-brand-blue"
          />
          <div aria-hidden="true" className="absolute -right-3 top-4 h-24 w-24 rounded-full bg-go/20 blur-2xl" />

          <div className="relative aspect-[4/5] overflow-hidden rounded-[10px] bg-[#c9cacc] shadow-lift ring-4 ring-white">
            <Image
              src="/images/profile/profile-main.jpg"
              alt={`Portrait of ${site.name}`}
              fill
              priority
              sizes="(max-width: 1024px) 90vw, 420px"
              className="object-cover object-[50%_30%]"
            />
          </div>

          {/* Floating cards: real facts from the site */}
          <a
            href="#testimonials"
            className="absolute -left-4 bottom-16 flex items-center gap-3 rounded-[8px] bg-white px-4 py-3 shadow-card ring-1 ring-line transition-transform hover:-translate-y-0.5 sm:-left-10"
          >
            <span className="flex text-[#F5A623]" aria-hidden="true">
              {[0, 1, 2, 3, 4].map((i) => (
                <Star key={i} size={14} fill="currentColor" strokeWidth={0} />
              ))}
            </span>
            <span className="text-[13px] font-bold text-ink">5-star Fiverr reviews</span>
          </a>

          <a
            href="#work"
            className="absolute -right-2 top-16 flex items-center gap-3 rounded-[8px] bg-white px-4 py-3 shadow-card ring-1 ring-line transition-transform hover:-translate-y-0.5 sm:-right-8"
          >
            <span className="grid h-9 w-9 place-items-center rounded-[6px] bg-brand-soft text-brand">
              <Bot size={18} aria-hidden />
            </span>
            <span className="leading-tight">
              <span className="block text-[15px] font-extrabold text-ink">14 AI agents</span>
              <span className="block text-[12px] text-muted">in one shipped system</span>
            </span>
          </a>
        </div>
      </div>

      {/* Service tabs */}
      <div className="container-site relative">
        <nav aria-label="Services" className="mt-14 flex justify-center overflow-x-auto no-scrollbar lg:mt-16">
          <ul className="flex gap-1 md:gap-4">
            {services.map((s, i) => (
              <li key={s.id}>
                <Link
                  href={`#service-${s.id}`}
                  className={`block whitespace-nowrap border-b-[3px] px-3 pb-4 text-[14px] font-semibold transition-colors ${
                    i === 0
                      ? "border-brand text-brand"
                      : "border-transparent text-ink hover:border-brand/40 hover:text-brand"
                  }`}
                >
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}
