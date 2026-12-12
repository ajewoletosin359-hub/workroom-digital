import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { testimonials } from "@/data/content";
import { site } from "@/data/site";

/* Screenshot testimonials, shown exactly as received, all visible at once. Hidden until data exists. */
export default function Testimonials() {
  if (testimonials.length === 0) return null;

  return (
    <section id="testimonials" aria-labelledby="testimonials-heading" className="scroll-mt-20 bg-white">
      <div className="container-site py-20 md:py-24">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-6">
          <div>
          <h2 id="testimonials-heading" className="text-[clamp(1.6rem,3vw,2.1rem)] font-bold text-ink">
            What clients say
          </h2>
          <p className="mt-2 flex items-center gap-2 text-[14px] font-semibold text-body">
            <span className="tracking-[0.1em] text-[#F5A623]" aria-hidden="true">★★★★★</span>
            Every review below is 5 stars, shown as posted on Fiverr
          </p>
          </div>
          <a
            href={site.fiverrUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[14px] font-bold text-brand hover:text-brand-deep"
          >
            See my Fiverr profile <ArrowUpRight size={15} aria-hidden />
          </a>
        </div>

        <div className="mt-10 grid items-start gap-6 md:grid-cols-2">
          {testimonials.map((t) => (
            <figure
              key={t.src}
              className="overflow-hidden rounded-card border border-line bg-white shadow-card"
            >
              <Image
                src={t.src}
                alt={`Testimonial from ${t.from}`}
                width={t.width}
                height={t.height}
                className="h-auto w-full"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <figcaption className="border-t border-line bg-mist px-5 py-4 text-[14px] font-semibold text-ink">
                {t.from}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
