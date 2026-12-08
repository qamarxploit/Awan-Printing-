import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import { SERVICES } from "@/data/catalog";
import { usePageMeta } from "@/hooks/usePageMeta";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { Button } from "@/components/Button";
import { CtaBand } from "@/components/CtaBand";
import { cn } from "@/utils/cn";

export default function Services() {
  usePageMeta(
    "Printing & Design Services | Awan Printing Press, Wah Cantt",
    "Business printing, large format flex and signboards, stickers and packaging, wedding cards, customized merchandise, graphic design, branding and stamps in Wah Cantt.",
  );
  const [params] = useSearchParams();
  const focus = params.get("focus");

  useEffect(() => {
    if (!focus) return;
    const t = setTimeout(() => {
      document.getElementById(focus)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 450);
    return () => clearTimeout(t);
  }, [focus]);

  return (
    <>
      <PageHero
        eyebrow="Our Services"
        title="Everything You Need to Make Your Brand Stand Out."
        description="Complete printing, designing, and branding solutions for businesses, organizations, and individuals."
      >
        <ul className="flex flex-wrap gap-2.5" aria-label="Jump to a service category">
          {SERVICES.map((s) => (
            <li key={s.id}>
              <button
                type="button"
                onClick={() => document.getElementById(s.id)?.scrollIntoView({ behavior: "smooth", block: "start" })}
                className="glass-dark rounded-md px-3.5 py-2 text-sm font-medium text-white/85 transition hover:border-gold hover:text-gold"
              >
                <span className="mr-1.5 font-bold text-gold">{s.letter}</span>
                {s.title.split(" & ")[0].replace(" Printing", "")}
              </button>
            </li>
          ))}
        </ul>
      </PageHero>

      <div className="bg-white">
        {SERVICES.map((s, i) => {
          const flip = i % 2 === 1;
          const tint = i % 2 === 1 ? "bg-mist" : "bg-white";
          return (
            <section key={s.id} id={s.id} className={cn("scroll-mt-4 py-16 sm:py-24", tint)}>
              <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16">
                <Reveal className={cn("relative", flip && "lg:order-2")} x={flip ? 24 : -24} y={0}>
                  <div className="relative aspect-[5/4] overflow-hidden rounded-xl shadow-[0_30px_60px_-30px_rgba(8,20,51,0.45)]">
                    <img
                      src={s.image}
                      alt={s.alt}
                      loading="lazy"
                      decoding="async"
                      style={{ objectPosition: s.position }}
                      className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                    />
                  </div>
                  <span
                    className={cn(
                      "absolute -top-5 grid h-16 w-16 place-items-center rounded-lg bg-navy-900 font-display text-3xl font-extrabold text-gold shadow-xl",
                      flip ? "-right-2 sm:-right-5" : "-left-2 sm:-left-5",
                    )}
                    aria-hidden="true"
                  >
                    {s.letter}
                  </span>
                </Reveal>

                <Reveal delay={0.1} className={cn(flip && "lg:order-1")}>
                  <h2 className="text-3xl font-extrabold leading-tight text-navy-900 sm:text-4xl">{s.title}</h2>
                  <p className="mt-4 text-lg leading-relaxed text-slate-body">{s.description}</p>
                  <ul className="mt-7 grid gap-x-6 gap-y-3 sm:grid-cols-2">
                    {s.items.map((item) => (
                      <li key={item} className="flex items-start gap-3 border-b border-line pb-3 text-[0.97rem] font-medium text-navy-900">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-electric-700" strokeWidth={3} />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <Button to={`/contact?service=${encodeURIComponent(s.title)}`} variant="navy">
                      Enquire About This <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Button>
                  </div>
                </Reveal>
              </div>
            </section>
          );
        })}
      </div>

      <CtaBand title="Not sure which service you need?" text="Describe your idea and we will help you choose the right print and design." />
    </>
  );
}
