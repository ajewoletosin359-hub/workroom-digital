import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { site } from "@/data/site";
import { services } from "@/data/services";

export default function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-white pt-[68px] shadow-[0_10px_30px_-20px_rgba(22,25,92,0.25)]"
    >
      {/* Soft violet glow behind the headline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[520px]"
        style={{
          background:
            "radial-gradient(50% 60% at 50% 0%, rgba(75,34,214,0.10) 0%, rgba(46,91,255,0.04) 45%, transparent 75%)",
        }}
      />

      <div className="container-site relative pb-0 pt-16 text-center md:pt-24">
        <p className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-3.5 py-1.5 text-[12px] font-semibold text-body">
          <span className="relative flex h-2 w-2" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-go opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-go" />
          </span>
          {site.availability}
        </p>

        <h1
          id="hero-heading"
          className="mx-auto mt-6 max-w-4xl text-[clamp(2.4rem,6vw,4.4rem)] font-extrabold leading-[1.05] tracking-[-0.02em] text-ink"
        >
          AI automation that gives your team its time back.
        </h1>

        <p className="mt-5 text-[12.5px] font-bold uppercase tracking-[0.16em] text-ink/70">
          {site.name} · {site.role}
        </p>

        <p className="mx-auto mt-5 max-w-2xl text-[17px] leading-relaxed text-body">
          I build AI agents, automated workflows and custom web apps for businesses that are tired of
          doing the same work by hand every week.
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <Link href="#contact" className="btn btn-brand">
            Start a project <ChevronRight size={15} aria-hidden />
          </Link>
          <Link href="#work" className="btn btn-ghost">
            See my work <ChevronRight size={15} aria-hidden />
          </Link>
        </div>

        {/* Service tabs, styled like a category bar */}
        <nav aria-label="Services" className="mt-14 flex justify-center overflow-x-auto no-scrollbar">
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
