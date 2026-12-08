import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Palette, Printer, MapPin } from "lucide-react";
import { IMG, PRODUCTS, SERVICES } from "@/data/catalog";
import { NAV } from "@/data/site";
import { usePageMeta } from "@/hooks/usePageMeta";
import { Button } from "@/components/Button";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { ProductCard } from "@/components/ProductCard";
import { PromoBanner } from "@/components/PromoBanner";
import { ProcessTimeline } from "@/components/ProcessTimeline";
import { CtaBand } from "@/components/CtaBand";

const FEATURED_SERVICE_IDS = ["business", "large-format", "stickers-packaging", "wedding"];
const SPANS = ["lg:col-span-7", "lg:col-span-5", "lg:col-span-5", "lg:col-span-7"];

const FEATURED_PRODUCT_IDS = ["business-cards", "banners", "wedding", "mugs"];

function CropMarks({ className = "" }: { className?: string }) {
  const m = "absolute h-5 w-5 border-gold";
  return (
    <div className={`pointer-events-none absolute ${className}`} aria-hidden="true">
      <span className={`${m} left-0 top-0 border-l-2 border-t-2`} />
      <span className={`${m} right-0 top-0 border-r-2 border-t-2`} />
      <span className={`${m} bottom-0 left-0 border-b-2 border-l-2`} />
      <span className={`${m} bottom-0 right-0 border-b-2 border-r-2`} />
    </div>
  );
}

function Hero() {
  const facts = [
    { icon: Palette, title: "Design + Print", text: "Design and printing under one roof" },
    { icon: Printer, title: `5 Years`, text: "Graphic & print media design experience" },
    { icon: MapPin, title: "Wah Cantt", text: "Serving Taxila and nearby areas too" },
  ];
  return (
    <section className="on-dark relative overflow-hidden bg-navy-900 text-white">
      <div className="halftone absolute inset-0" aria-hidden="true" />
      <div className="absolute -right-40 top-10 h-[34rem] w-[34rem] rounded-full bg-electric/20 blur-3xl" aria-hidden="true" />
      <div className="absolute -left-40 bottom-0 h-80 w-80 rounded-full bg-navy-600/50 blur-3xl" aria-hidden="true" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 pb-16 pt-32 sm:px-8 sm:pt-36 lg:grid-cols-[1.12fr_0.88fr] lg:gap-8 lg:pb-16 lg:pt-32">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="glass-dark inline-flex items-center gap-2 rounded-md px-3.5 py-2 text-[0.7rem] font-bold uppercase tracking-[0.22em] text-gold sm:text-xs"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-gold" /> Printing • Designing • Branding
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 text-[2.9rem] font-extrabold uppercase leading-[0.95] sm:text-7xl lg:text-[4.8rem]"
          >
            We Print
            <br />
            Your <span className="text-gold">Ideas.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg"
          >
            From business essentials to creative branding and custom printing, we bring your ideas to life with professional design and printing solutions.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-8 flex flex-col gap-3 sm:flex-row lg:flex-wrap lg:items-center"
          >
            <Button to="/services" size="lg">
              Explore Our Services <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Button>
            <Button to="/contact" variant="outlineDark" size="lg">
              Get a Free Quote
            </Button>

            {/* Desktop only: quick menu links right next to the hero buttons */}
            <div className="hidden lg:flex lg:flex-wrap lg:items-center lg:gap-2 lg:pt-1">
              {NAV.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="glass-dark inline-flex items-center gap-1 rounded-full border border-white/15 px-3.5 py-2 text-xs font-semibold text-white/85 transition hover:border-gold hover:bg-gold hover:text-navy-950"
                >
                  {item.label}
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-70" />
                </Link>
              ))}
            </div>
          </motion.div>
        </div>

        {/* art-directed composition: smaller and slightly higher on desktop */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-xl lg:-mt-8 lg:max-w-[26rem]"
        >
          <CropMarks className="-inset-3 sm:-inset-4 lg:-inset-3" />
          <div className="relative aspect-[4/3.3] overflow-hidden rounded-xl shadow-[0_40px_80px_-30px_rgba(0,0,0,0.7)] ring-1 ring-white/15">
            <img
              src={IMG.hero}
              alt="Printed business cards, brochures, letterhead, packaging box, sticker roll and colour swatches in navy, blue and gold"
              className="h-full w-full object-cover"
              fetchPriority="high"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-950/50 via-transparent to-transparent" />
          </div>

          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-8 -left-2 w-36 overflow-hidden rounded-lg border-4 border-white shadow-2xl sm:-left-8 sm:w-48 lg:-bottom-6 lg:-left-6 lg:w-36"
          >
            <img src={IMG.wedding} alt="Wedding invitation with gold detailing" className="aspect-[3/4] w-full object-cover" loading="eager" />
          </motion.div>

          <div className="glass-dark absolute -right-1 bottom-6 max-w-[11.5rem] rounded-lg p-4 sm:-right-5 sm:max-w-[13rem] lg:-right-4 lg:bottom-4 lg:max-w-[11.5rem] lg:p-3">
            <p className="text-[0.65rem] font-bold uppercase tracking-[0.2em] text-gold">Complete solutions</p>
            <p className="mt-1.5 text-sm leading-snug text-white/90 lg:text-xs">
              Cards, banners, labels, packaging, stationery & custom merchandise.
            </p>
          </div>
        </motion.div>
      </div>

      <div className="relative border-t border-white/10 bg-navy-950/40">
        <div className="mx-auto grid max-w-7xl gap-px px-5 sm:grid-cols-3 sm:px-8">
          {facts.map((f) => (
            <div key={f.title} className="flex items-center gap-4 py-5 sm:px-4 sm:first:pl-0">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-white/10 text-gold">
                <f.icon className="h-5 w-5" />
              </span>
              <div>
                <p className="font-display text-lg font-bold">{f.title}</p>
                <p className="text-sm text-white/60">{f.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FeaturedServices() {
  const featured = FEATURED_SERVICE_IDS.map((id) => SERVICES.find((s) => s.id === id)!);
  const others = SERVICES.filter((s) => !FEATURED_SERVICE_IDS.includes(s.id));
  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Our Services"
            title="Everything You Need to Make Your Brand Stand Out."
            description="Complete printing, designing, and branding solutions for businesses, organizations, and individuals."
          />
          <Reveal>
            <Button to="/services" variant="outline">
              All Services <ArrowRight className="h-4 w-4" />
            </Button>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-12">
          {featured.map((s, i) => (
            <Reveal key={s.id} delay={(i % 2) * 0.1} className={SPANS[i]}>
              <Link
                to={`/services?focus=${s.id}`}
                className="group relative block h-80 overflow-hidden rounded-xl bg-navy-900 sm:h-[22rem]"
                aria-label={`${s.title} — view details`}
              >
                <img
                  src={s.image}
                  alt={s.alt}
                  loading="lazy"
                  style={{ objectPosition: s.position }}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/95 via-navy-950/35 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-7">
                  <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold">{s.letter} — Category</span>
                  <h3 className="mt-2 text-2xl font-bold leading-tight">{s.title}</h3>
                  <p className="mt-2 max-w-md text-sm text-white/75">{s.items.slice(0, 4).join(" · ")}</p>
                </div>
                <span className="absolute right-5 top-5 grid h-10 w-10 place-items-center rounded-full bg-white/90 text-navy-900 opacity-0 transition-all duration-300 group-hover:opacity-100">
                  <ArrowUpRight className="h-5 w-5" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-8 flex flex-wrap items-center gap-3">
          <span className="text-sm font-semibold text-slate-body">Also available:</span>
          {others.map((s) => (
            <Link
              key={s.id}
              to={`/services?focus=${s.id}`}
              className="rounded-md border border-line bg-mist px-3.5 py-2 text-sm font-medium text-navy-900 transition hover:border-navy-900 hover:bg-navy-900 hover:text-white"
            >
              {s.title}
            </Link>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

function SelectedProducts() {
  const items = FEATURED_PRODUCT_IDS.map((id) => PRODUCTS.find((p) => p.id === id)!);
  return (
    <section className="bg-mist py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Featured Products"
            title="Print Products Worth Showing Off"
            description="A selection of what we print. Prices are shared on request, so message us for a quote."
          />
          <Reveal>
            <Button to="/products" variant="outline">
              View All Products <ArrowRight className="h-4 w-4" />
            </Button>
          </Reveal>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.08}>
              <ProductCard product={p} />
            </Reveal>
          ))}
        </div>
        <p className="mt-6 text-xs text-slate-body">Images are illustrative product visuals, not photographs of completed customer orders.</p>
      </div>
    </section>
  );
}

export default function Home() {
  usePageMeta(
    "Awan Printing Press | Printing, Designing & Branding in Wah Cantt",
    "We Print Your Ideas. Business cards, banners, stickers, packaging, wedding cards, custom merchandise and graphic design at City Market Plaza, New City Phase-2, Wah Cantt.",
  );
  return (
    <>
      <Hero />
      <FeaturedServices />
      <PromoBanner />
      <SelectedProducts />
      <ProcessTimeline />
      <CtaBand />
    </>
  );
}
