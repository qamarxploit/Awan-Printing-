import { useState } from "react";
import { Brush, Handshake, Layers, MapPin, Palette, Store } from "lucide-react";
import { SITE } from "@/data/site";
import { usePageMeta } from "@/hooks/usePageMeta";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { CtaBand } from "@/components/CtaBand";
import { Button } from "@/components/Button";
import { IMG } from "@/data/catalog";

const EXPERTISE = [
  "Graphic Designing",
  "Print Media Designing",
  "Branding & Visual Identity",
  "Digital & Offset Printing",
  "CorelDRAW",
  "Canva",
  "Advertising & Promotional Designs",
];

const REASONS = [
  { icon: Layers, title: "Complete Printing & Designing Solutions", text: "Design and print handled together, so your idea moves smoothly from concept to finished product." },
  { icon: Palette, title: "Creative Design Expertise", text: "Designs created by a graphic designer with five years of print media experience." },
  { icon: Store, title: "Business & Corporate Printing", text: "Cards, letterheads, bill books and stationery for businesses and organizations." },
  { icon: Brush, title: "Customized Printing Options", text: "Merchandise, gifts and one-off pieces printed with your own artwork and message." },
  { icon: MapPin, title: "Local Service in Wah Cantt", text: "Visit us at City Market Plaza, New City Phase-2, or reach us on WhatsApp." },
  { icon: Handshake, title: "Personal Customer Assistance", text: "You talk directly with the team about your requirements and approve your design before printing." },
];

export default function About() {
  usePageMeta(
    "About Awan Printing Press | Ubaid Ullah Awan, Wah Cantt",
    "Awan Printing Press is a printing, graphic designing, branding and advertising business in Wah Cantt, led by graphic designer Ubaid Ullah Awan with 5 years of print media design experience.",
  );
  const [photoError, setPhotoError] = useState(false);

  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="Your Ideas Deserve the Right Print."
        description="Awan Printing Press is a printing, graphic designing, branding and advertising business serving customers in Wah Cantt and nearby areas."
      />

      {/* Introduction */}
      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16">
          <Reveal x={-24} y={0} className="relative">
            <div className="relative aspect-[5/4] overflow-hidden rounded-xl shadow-[0_30px_60px_-30px_rgba(8,20,51,0.45)]">
              <img src={IMG.brochures} alt="Printed brochures and flyers on a desk" loading="lazy" className="h-full w-full object-cover" />
            </div>
            <div className="glass absolute -bottom-6 right-4 max-w-[15rem] rounded-xl p-4 shadow-xl sm:-right-6">
              <p className="font-display text-4xl font-extrabold text-navy-900">
                {SITE.experienceYears}
                <span className="text-electric-700"> yrs</span>
              </p>
              <p className="mt-1 text-sm leading-snug text-slate-body">Graphic designing and print media designing experience</p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.22em] text-electric-700">
              <span className="h-0.5 w-8 bg-electric" /> Who We Are
            </p>
            <h2 className="mt-4 text-3xl font-extrabold leading-tight text-navy-900 sm:text-4xl">We Print Your Ideas.</h2>
            <div className="mt-5 space-y-4 text-lg leading-relaxed text-slate-body">
              <p>
                {SITE.name} offers {SITE.secondary.toLowerCase().replace(/\.$/, "")}, from everyday business stationery to creative branding, packaging, banners, wedding cards and customized merchandise.
              </p>
              <p>
                Our approach is simple: listen to your idea, shape it into a design you are happy with, and then print it. You see and approve the design before it goes to print.
              </p>
            </div>
            <div className="mt-7">
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-navy-900">Areas we serve</p>
              <ul className="mt-3 flex flex-wrap gap-2.5">
                {SITE.areas.map((a) => (
                  <li key={a} className="flex items-center gap-1.5 rounded-full border border-line bg-mist px-3.5 py-2 text-sm font-medium text-navy-900">
                    <MapPin className="h-3.5 w-3.5 text-electric-700" /> {a}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Owner */}
      <section className="on-dark relative overflow-hidden bg-navy-900 py-20 text-white sm:py-28">
        <div className="halftone absolute inset-0" aria-hidden="true" />
        <div className="pointer-events-none absolute -right-24 top-10 h-96 w-96 rounded-full bg-electric/15 blur-3xl" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <Reveal>
            <div className="glass-dark relative overflow-hidden rounded-2xl p-7 sm:p-9">
              {!photoError ? (
                <div className="relative h-36 w-36 overflow-hidden rounded-2xl border-2 border-gold/80 shadow-lg">
                  <img
                    src="/ubaid.jpg"
                    alt={SITE.owner}
                    onError={() => setPhotoError(true)}
                    className="h-full w-full object-cover"
                  />
                </div>
              ) : (
                <div
                  className="grid h-36 w-36 place-items-center rounded-2xl bg-gold font-display text-5xl font-extrabold text-navy-900"
                  aria-hidden="true"
                >
                  UA
                </div>
              )}
              <h3 className="mt-6 text-3xl font-extrabold">{SITE.owner}</h3>
              <p className="mt-2 text-gold">{SITE.ownerTitle}</p>
              <div className="mt-6 border-t border-white/10 pt-6">
                <p className="font-display text-5xl font-extrabold">
                  {SITE.experienceYears}
                  <span className="text-gold"> Years</span>
                </p>
                <p className="mt-1 text-white/70">of Graphic Designing and Print Media Designing experience.</p>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.22em] text-gold">
              <span className="h-0.5 w-8 bg-gold" /> Meet the Designer
            </p>
            <h2 className="mt-4 text-3xl font-extrabold leading-tight sm:text-4xl">Design Led by Hands-On Experience.</h2>
            <p className="mt-5 text-lg leading-relaxed text-white/70">
              Every project at Awan Printing Press starts with design. {SITE.owner} brings five years of graphic designing and print media designing to each job, so your print looks right before it is produced.
            </p>
            <h3 className="mt-8 text-sm font-bold uppercase tracking-[0.2em] text-white/60">Expertise</h3>
            <ul className="mt-4 flex flex-wrap gap-2.5">
              {EXPERTISE.map((e) => (
                <li key={e} className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-white/90">
                  {e}
                </li>
              ))}
            </ul>
            <div className="mt-9">
              <Button to="/contact">Talk to Us About Your Design</Button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Why choose */}
      <section className="bg-mist py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading eyebrow="Why Awan Printing Press" title="Why Customers Choose Us" description="Straightforward printing and design support, close to home." />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {REASONS.map((r, i) => (
              <Reveal key={r.title} delay={(i % 3) * 0.08}>
                <div className="group h-full rounded-2xl border border-line bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-navy-900 hover:shadow-[6px_6px_0_0_var(--color-gold)]">
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-navy-900 text-gold transition group-hover:bg-electric-700 group-hover:text-white">
                    <r.icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-5 text-xl font-bold leading-snug text-navy-900">{r.title}</h3>
                  <p className="mt-2.5 leading-relaxed text-slate-body">{r.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title="Let's talk about your next print." />
    </>
  );
}
