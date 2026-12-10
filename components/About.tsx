import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { site } from "@/data/site";
import { tools } from "@/data/content";
import Reveal from "./Reveal";

export default function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="band-night scroll-mt-16 text-white">
      <div className="container-site py-20 md:py-28">
        <div className="grid items-start gap-6 md:grid-cols-2 md:gap-14">
          <h2 id="about-heading" className="text-[clamp(1.6rem,3vw,2.1rem)] font-bold">
            Hi, I&rsquo;m {site.firstName}.
          </h2>
          <p className="text-[16px] leading-relaxed text-white/80">
            I&rsquo;m an AI automation engineer. I design and build the systems that take repetitive
            work off a team&rsquo;s plate: agents that make first-pass decisions, workflows that move
            data between your tools, and web apps that put it all in one place.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-[minmax(0,380px)_1fr]">
          {/* Profile card */}
          <Reveal>
            <article className="h-full rounded-card border border-white/15 bg-white/[0.04] p-5 backdrop-blur-sm">
              <div className="relative aspect-[4/3.4] overflow-hidden rounded-[3px] bg-brand-night">
                <Image
                  src="/images/profile/profile-main.jpg"
                  alt={`Portrait of ${site.name}`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 380px"
                  className="object-cover object-top"
                />
              </div>
              <p className="mt-5 text-[18px] font-bold">{site.name}</p>
              <dl className="mt-3 divide-y divide-white/10 border-t border-white/10 text-[14px]">
                <div className="flex justify-between py-3">
                  <dt className="text-white/60">Focus</dt>
                  <dd>AI Automation</dd>
                </div>
                <div className="flex justify-between py-3">
                  <dt className="text-white/60">Works</dt>
                  <dd>Remote, worldwide</dd>
                </div>
                <div className="flex justify-between py-3">
                  <dt className="text-white/60">Status</dt>
                  <dd className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-go" aria-hidden="true" />
                    {site.availability}
                  </dd>
                </div>
              </dl>
              {site.socials.length ? (
                <div className="mt-2 flex gap-4 border-t border-white/10 pt-4">
                  {site.socials.map((s) => (
                    <a
                      key={s.href}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[13px] font-bold uppercase tracking-[0.06em] text-white/80 hover:text-white"
                    >
                      {s.label} ↗
                    </a>
                  ))}
                </div>
              ) : null}
            </article>
          </Reveal>

          {/* How I think + tools */}
          <Reveal delay={100}>
            <div className="flex h-full flex-col rounded-card border border-white/15 bg-white/[0.04] p-7 md:p-9">
              <div className="grid gap-8 sm:grid-cols-3">
                {[
                  { t: "Problem first", d: "I start from the hours being lost, not the tool. If a spreadsheet fixes it, you get a spreadsheet." },
                  { t: "Built to last", d: "Error handling, logging and alerts are part of every build, not an extra." },
                  { t: "Yours to own", d: "Plain-language docs and a walkthrough. No lock-in, no black boxes." },
                ].map((x) => (
                  <div key={x.t}>
                    <span className="block h-1 w-8 rounded-full bg-go" aria-hidden="true" />
                    <p className="mt-4 text-[16px] font-bold">{x.t}</p>
                    <p className="mt-2 text-[14.5px] leading-relaxed text-white/70">{x.d}</p>
                  </div>
                ))}
              </div>

              <div className="mt-10 border-t border-white/10 pt-8">
                <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-white/60">Tools I work with</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {tools.map((t) => (
                    <li
                      key={t}
                      className="rounded-full border border-white/20 px-3.5 py-1.5 text-[13px] font-semibold text-white/90"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-auto flex flex-wrap items-center gap-6 pt-10">
                <Link href="#contact" className="btn btn-go">
                  Work with me <ChevronRight size={15} aria-hidden />
                </Link>
                <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="text-[13px] font-bold uppercase tracking-[0.04em] text-white hover:text-go">
                  Message on WhatsApp ›
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
