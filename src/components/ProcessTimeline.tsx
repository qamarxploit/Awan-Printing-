import { PROCESS } from "@/data/catalog";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function ProcessTimeline() {
  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="How It Works"
          title="From Your Idea to Your Print Order"
          description="A simple four-step journey. You approve the design before anything is printed."
        />
        <ol className="relative mt-14 grid gap-10 lg:grid-cols-4 lg:gap-6">
          {/* connecting line */}
          <span className="absolute left-[1.65rem] top-4 hidden h-[calc(100%-2rem)] w-px bg-navy-900/15 max-lg:block" aria-hidden="true" />
          <span className="absolute left-[12%] right-[12%] top-[1.65rem] hidden h-px border-t-2 border-dashed border-sky-400/35 lg:block" aria-hidden="true" />
          {PROCESS.map((s, i) => (
            <li key={s.n} className="relative">
              <Reveal delay={i * 0.1} className="flex gap-5 lg:flex-col lg:items-center lg:text-center">
                <span className="gradient-ring relative z-10 grid h-[3.3rem] w-[3.3rem] shrink-0 place-items-center rounded-full border-2 border-navy-900 bg-white font-display text-lg font-extrabold text-navy-900 shadow-[4px_4px_0_0_var(--color-gold)]">
                  {s.n}
                </span>
                <div className="lg:mt-6">
                  <h3 className="text-xl font-bold text-navy-900">{s.title}</h3>
                  <p className="mt-2 leading-relaxed text-slate-body">{s.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
