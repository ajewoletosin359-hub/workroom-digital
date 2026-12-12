"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { FileText, Play, X, ArrowUpRight, Clock, ChevronDown } from "lucide-react";
import { projects, categoryLabels, type Project, type ProjectCategory } from "@/data/projects";
import Reveal from "./Reveal";

type Filter = "all" | ProjectCategory;

/** Cards shown before "Show all projects". The first ones in data/projects.ts are the strongest. */
const INITIAL_COUNT = 9;

/* Card thumbnail: the real screenshot, the video's first frame, or a cover for PDFs. */
function Thumb({ p }: { p: Project }) {
  const cover = p.gallery?.[0];
  if (cover) {
    return (
      <Image
        src={cover.src}
        alt={cover.caption}
        fill
        sizes="(max-width: 768px) 100vw, 33vw"
        className="object-cover object-left-top transition-transform duration-500 group-hover:scale-[1.04]"
      />
    );
  }
  if (p.imageSrc) {
    return (
      <Image
        src={p.imageSrc.src}
        alt={p.imageSrc.alt}
        fill
        sizes="(max-width: 768px) 100vw, 33vw"
        className="object-cover object-left-top transition-transform duration-500 group-hover:scale-[1.04]"
      />
    );
  }
  if (p.videoSrc) {
    return (
      <>
        <video
          src={`${p.videoSrc}#t=1`}
          muted
          playsInline
          preload="metadata"
          aria-hidden="true"
          tabIndex={-1}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />
        <span className="absolute inset-0 grid place-items-center bg-brand-night/25">
          <span className="grid h-14 w-14 place-items-center rounded-full bg-white/95 text-brand shadow-lift">
            <Play size={20} className="ml-0.5" fill="currentColor" aria-hidden />
          </span>
        </span>
      </>
    );
  }
  return (
    <div className="band-night absolute inset-0 flex flex-col justify-between p-5 text-white">
      <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-white/60">Workflow docs</span>
      <div>
        <FileText size={26} className="text-go" aria-hidden />
        <p className="mt-3 max-w-[85%] text-[19px] font-bold leading-tight">{p.title}</p>
      </div>
    </div>
  );
}

function ProjectModal({ p, onClose }: { p: Project; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeRef.current?.focus();
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-title"
      className="fixed inset-0 z-[60] flex items-start justify-center overflow-y-auto bg-brand-night/70 p-4 backdrop-blur-sm md:p-10"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl overflow-hidden rounded-card bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          ref={closeRef}
          onClick={onClose}
          aria-label="Close project"
          className="absolute right-3 top-3 z-10 grid h-10 w-10 place-items-center rounded-full bg-white/95 text-ink shadow-card hover:text-brand"
        >
          <X size={20} />
        </button>

        <div className="bg-mist">
          {p.videoSrc ? (
            <video src={p.videoSrc} controls autoPlay playsInline className="aspect-video w-full bg-black" />
          ) : p.gallery?.length ? (
            <Image
              src={p.gallery[0].src}
              alt={p.gallery[0].caption}
              width={p.gallery[0].width}
              height={p.gallery[0].height}
              className="h-auto w-full"
              sizes="(max-width: 1024px) 100vw, 900px"
              priority
            />
          ) : p.imageSrc ? (
            <Image
              src={p.imageSrc.src}
              alt={p.imageSrc.alt}
              width={p.imageSrc.width}
              height={p.imageSrc.height}
              className="h-auto w-full"
              sizes="(max-width: 1024px) 100vw, 900px"
            />
          ) : p.docSrc ? (
            <div className="band-night flex flex-col items-start gap-5 p-8 text-white md:flex-row md:items-center md:justify-between md:p-12">
              <div className="flex items-center gap-4">
                <span className="grid h-14 w-14 place-items-center rounded-[6px] bg-white/10">
                  <FileText size={24} className="text-go" aria-hidden />
                </span>
                <div>
                  <p className="font-bold">{p.docSrc.title}</p>
                  <p className="mt-1 text-[13px] text-white/60">PDF · opens in a new tab</p>
                </div>
              </div>
              <a href={p.docSrc.src} target="_blank" rel="noopener noreferrer" className="btn btn-go">
                View document <ArrowUpRight size={15} aria-hidden />
              </a>
            </div>
          ) : null}
        </div>

        <div className="p-7 md:p-10">
          <div className="flex flex-wrap items-center gap-3">
            <span className="pill">{categoryLabels[p.category]}</span>
            {p.timeline ? (
              <span className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-muted">
                <Clock size={13} aria-hidden /> {p.timeline}
              </span>
            ) : null}
          </div>
          <h3 id="project-title" className="mt-4 text-[clamp(1.5rem,3vw,2rem)] font-extrabold leading-tight text-ink">
            {p.title}
          </h3>
          <p className="mt-4 max-w-2xl text-[16px] leading-relaxed text-body">{p.summary}</p>

          {p.stats?.length ? (
            <dl className="mt-8 grid gap-px overflow-hidden rounded-card border border-line bg-line sm:grid-cols-3">
              {p.stats.map((st) => (
                <div key={st.label} className="bg-white p-5">
                  <dt className="sr-only">{st.label}</dt>
                  <dd className="text-[30px] font-extrabold leading-none text-brand">{st.value}</dd>
                  <dd className="mt-2 text-[13.5px] leading-snug text-body">{st.label}</dd>
                </div>
              ))}
            </dl>
          ) : null}

          <div className="mt-8 grid gap-6 border-t border-line pt-8 md:grid-cols-2">
            <div>
              <p className="eyebrow">The problem</p>
              <p className="mt-2.5 text-[15px] leading-relaxed text-body">{p.problem}</p>
            </div>
            <div>
              <p className="eyebrow">The solution</p>
              <p className="mt-2.5 text-[15px] leading-relaxed text-body">{p.solution}</p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-2">
            {p.tools.map((t) => (
              <span key={t} className="rounded-full border border-line px-3 py-1.5 text-[12.5px] font-semibold text-ink">
                {t}
              </span>
            ))}
          </div>

          {p.gallery && p.gallery.length > 1 ? (
            <div className="mt-10 border-t border-line pt-8">
              <p className="eyebrow">Inside the product</p>
              <div className="mt-5 space-y-8">
                {p.gallery.slice(1).map((g) => (
                  <figure key={g.src} className="overflow-hidden rounded-card border border-line">
                    <Image
                      src={g.src}
                      alt={g.caption}
                      width={g.width}
                      height={g.height}
                      className="h-auto w-full"
                      sizes="(max-width: 1024px) 100vw, 820px"
                    />
                    <figcaption className="border-t border-line bg-mist px-5 py-3 text-[13.5px] font-semibold text-ink">
                      {g.caption}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          ) : null}

          {p.docSrc && (p.gallery?.length || p.imageSrc || p.videoSrc) ? (
            <div className="mt-10 flex flex-col gap-4 rounded-card bg-mist p-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                <FileText size={22} className="shrink-0 text-brand" aria-hidden />
                <p className="text-[15px] font-bold text-ink">{p.docSrc.title}</p>
              </div>
              <a href={p.docSrc.src} target="_blank" rel="noopener noreferrer" className="btn btn-brand self-start sm:self-auto">
                Read the PDF <ArrowUpRight size={15} aria-hidden />
              </a>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}

export default function Work() {
  const [filter, setFilter] = useState<Filter>("all");
  const [active, setActive] = useState<Project | null>(null);
  const close = useCallback(() => setActive(null), []);
  const [expanded, setExpanded] = useState(false);

  // Only show filter tabs for categories that actually have projects.
  const filters = useMemo(() => {
    const present = new Set(projects.map((p) => p.category));
    return [
      { id: "all" as Filter, label: "All" },
      ...(Object.keys(categoryLabels) as ProjectCategory[])
        .filter((c) => present.has(c))
        .map((c) => ({ id: c as Filter, label: `${categoryLabels[c]}s` })),
    ];
  }, []);

  const shown = filter === "all" ? projects : projects.filter((p) => p.category === filter);
  const visible = expanded ? shown : shown.slice(0, INITIAL_COUNT);
  const hiddenCount = shown.length - visible.length;

  return (
    <section id="work" aria-labelledby="work-heading" className="scroll-mt-20 bg-mist">
      <div className="container-site py-20 md:py-24">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <h2 id="work-heading" className="text-[clamp(1.6rem,3vw,2.1rem)] font-bold text-ink">
            <span className="text-brand">Selected Work</span>
            <span className="mx-3 font-light text-ink/30">|</span>
            <span className="font-medium">{new Date().getFullYear()}</span>
          </h2>
          <p className="text-[12px] font-bold uppercase tracking-[0.1em] text-ink/70">
            {projects.length} shipped projects
          </p>
        </div>

        <div role="tablist" aria-label="Filter projects" className="mt-7 flex flex-wrap gap-2">
          {filters.map((f) => (
            <button
              key={f.id}
              role="tab"
              aria-selected={filter === f.id}
              onClick={() => {
                setFilter(f.id);
                setExpanded(false);
              }}
              className={`rounded-[4px] border px-4 py-2.5 text-[13px] font-semibold transition-colors ${
                filter === f.id
                  ? "border-brand bg-brand text-white"
                  : "border-line bg-white text-ink hover:border-brand/40 hover:text-brand"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 3) * 70}>
              <button
                onClick={() => setActive(p)}
                className="group block w-full text-left"
                aria-label={`Open project: ${p.title}`}
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-[3px] bg-white shadow-card ring-1 ring-line transition-shadow duration-300 group-hover:shadow-lift">
                  <Thumb p={p} />
                </div>
                <div className="mt-4">
                  <span className="pill">{categoryLabels[p.category]}</span>
                </div>
                <h3 className="mt-3 text-[18px] font-bold leading-snug text-ink transition-colors group-hover:text-brand">
                  {p.title}
                </h3>
                <p className="mt-1 text-[13.5px] font-medium text-brand">{p.tagline}</p>
              </button>
            </Reveal>
          ))}
        </div>

        {hiddenCount > 0 || expanded ? (
          <div className="mt-12 flex justify-center">
            <button
              onClick={() => {
                if (expanded) document.getElementById("work")?.scrollIntoView({ behavior: "smooth" });
                setExpanded((v) => !v);
              }}
              aria-expanded={expanded}
              className="btn btn-ghost"
            >
              {expanded ? "Show fewer projects" : `Show all projects (${shown.length})`}
              <ChevronDown size={15} aria-hidden className={expanded ? "rotate-180" : ""} />
            </button>
          </div>
        ) : null}

        {/* Inline call-to-action strip */}
        <Reveal>
          <div className="sheen mt-16 flex flex-col gap-6 rounded-card bg-white px-7 py-7 shadow-card md:flex-row md:items-center md:justify-between md:px-10">
            <p className="text-[18px] leading-snug text-ink">
              Have a process that eats your week?
              <br />
              <span className="font-bold">Let&rsquo;s see if it can run itself.</span>
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="#contact" className="btn btn-go">
                Tell me about it <ArrowUpRight size={15} aria-hidden />
              </a>
              <a href="#process" className="btn btn-ghost">
                How it works
              </a>
            </div>
          </div>
        </Reveal>
      </div>

      {active ? <ProjectModal p={active} onClose={close} /> : null}
    </section>
  );
}
