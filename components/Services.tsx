import Link from "next/link";
import { Bot, Workflow, AppWindow, Check, ChevronRight } from "lucide-react";
import { services } from "@/data/services";
import Reveal from "./Reveal";

const icons = { agents: Bot, automation: Workflow, webapp: AppWindow };

export default function Services() {
  return (
    <section id="services" aria-labelledby="services-heading" className="scroll-mt-20 bg-white">
      <div className="container-site py-20 md:py-24">
        <div className="flex flex-col gap-4 border-b border-line pb-6 md:flex-row md:items-end md:justify-between">
          <h2 id="services-heading" className="text-[clamp(1.6rem,3vw,2.1rem)] font-bold text-ink">
            <span className="text-brand">AI Automation</span>
            <span className="mx-3 font-light text-ink/30">|</span>
            <span className="font-medium">What I build</span>
          </h2>
          <p className="text-[12px] font-bold uppercase tracking-[0.1em] text-ink/70">
            One service · three ways to deliver it
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {services.map((s, i) => {
            const Icon = icons[s.id];
            return (
              <Reveal key={s.id} delay={i * 80}>
                <article
                  id={`service-${s.id}`}
                  className="group flex h-full scroll-mt-28 flex-col rounded-card border border-line bg-white p-7 transition-all duration-200 hover:-translate-y-1 hover:border-brand/30 hover:shadow-card"
                >
                  <span className="grid h-12 w-12 place-items-center rounded-[6px] bg-brand-soft text-brand transition-colors group-hover:bg-brand group-hover:text-white">
                    <Icon size={22} aria-hidden />
                  </span>
                  <h3 className="mt-6 text-[20px] font-bold text-ink">{s.title}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-body">{s.summary}</p>
                  <ul className="mt-6 space-y-2.5 border-t border-line pt-6">
                    {s.points.map((p) => (
                      <li key={p} className="flex items-start gap-2.5 text-[14px] text-ink">
                        <Check size={16} className="mt-0.5 shrink-0 text-go" aria-hidden />
                        {p}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="#contact"
                    className="mt-auto inline-flex items-center gap-1 pt-7 text-[13px] font-bold uppercase tracking-[0.04em] text-brand"
                  >
                    Discuss a project <ChevronRight size={15} aria-hidden />
                  </Link>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
