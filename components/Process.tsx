import { processSteps } from "@/data/content";
import Reveal from "./Reveal";

export default function Process() {
  return (
    <section id="process" aria-labelledby="process-heading" className="scroll-mt-20 bg-white">
      <div className="container-site py-20 md:py-24">
        <div className="border-b border-line pb-6">
          <h2 id="process-heading" className="text-[clamp(1.6rem,3vw,2.1rem)] font-bold text-ink">
            How a project runs
          </h2>
        </div>

        <ol className="mt-10 grid gap-px overflow-hidden rounded-card border border-line bg-line sm:grid-cols-2 lg:grid-cols-5">
          {processSteps.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 60} className="bg-white p-6 md:p-7">
              <span className="text-[13px] font-extrabold text-brand">0{i + 1}</span>
              <h3 className="mt-3 text-[18px] font-bold text-ink">{s.title}</h3>
              <p className="mt-2 text-[14.5px] leading-relaxed text-body">{s.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
