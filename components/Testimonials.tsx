"use client";

import { useRef } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { testimonials } from "@/data/content";

/* Screenshot testimonials, shown exactly as received. Hidden until data exists. */
export default function Testimonials() {
  const track = useRef<HTMLDivElement>(null);
  if (testimonials.length === 0) return null;

  const scroll = (dir: 1 | -1) =>
    track.current?.scrollBy({ left: dir * track.current.clientWidth * 0.8, behavior: "smooth" });

  return (
    <section id="testimonials" aria-labelledby="testimonials-heading" className="scroll-mt-20 bg-white">
      <div className="container-site py-20 md:py-24">
        <div className="flex items-end justify-between gap-4 border-b border-line pb-6">
          <div>
            <h2 id="testimonials-heading" className="text-[clamp(1.6rem,3vw,2.1rem)] font-bold text-ink">
              What clients say
            </h2>
            <p className="mt-2 flex items-center gap-2 text-[14px] font-semibold text-body">
              <span className="tracking-[0.1em] text-[#F5A623]" aria-hidden="true">★★★★★</span>
              Every review below is 5 stars, shown as posted on Fiverr
            </p>
          </div>
          {testimonials.length > 1 ? (
            <div className="flex gap-2">
              <button onClick={() => scroll(-1)} aria-label="Previous" className="grid h-10 w-10 place-items-center rounded-full border border-line text-ink hover:border-brand hover:text-brand">
                <ChevronLeft size={18} />
              </button>
              <button onClick={() => scroll(1)} aria-label="Next" className="grid h-10 w-10 place-items-center rounded-full border border-line text-ink hover:border-brand hover:text-brand">
                <ChevronRight size={18} />
              </button>
            </div>
          ) : null}
        </div>

        <div ref={track} className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4">
          {testimonials.map((t) => (
            <figure
              key={t.src}
              className="flex w-[88%] shrink-0 snap-start flex-col overflow-hidden rounded-card border border-line bg-white shadow-card sm:w-[calc(50%-12px)]"
            >
              <Image
                src={t.src}
                alt={`Testimonial from ${t.from}`}
                width={t.width}
                height={t.height}
                className="h-auto w-full"
                sizes="(max-width: 640px) 88vw, 50vw"
              />
              <figcaption className="mt-auto border-t border-line bg-mist px-5 py-4 text-[14px] font-semibold text-ink">
                {t.from}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
