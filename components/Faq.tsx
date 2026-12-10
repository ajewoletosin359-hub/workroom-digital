import { Plus } from "lucide-react";
import { faqs } from "@/data/content";

export default function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-heading" className="scroll-mt-20 bg-mist">
      <div className="container-site grid gap-10 py-20 md:py-24 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div>
          <h2 id="faq-heading" className="text-[clamp(1.6rem,3vw,2.1rem)] font-bold text-ink">
            Frequently asked questions
          </h2>
          <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-body">
            Something else on your mind? Just ask. I reply to every message.
          </p>
        </div>
        <div className="divide-y divide-line rounded-card border border-line bg-white">
          {faqs.map((f) => (
            <details key={f.q} className="group px-6 py-5 md:px-7">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[16px] font-bold text-ink [&::-webkit-details-marker]:hidden">
                {f.q}
                <Plus size={18} className="shrink-0 text-brand transition-transform duration-200 group-open:rotate-45" aria-hidden />
              </summary>
              <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-body">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
