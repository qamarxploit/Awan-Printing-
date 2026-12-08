import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Info, X, ZoomIn } from "lucide-react";
import { PORTFOLIO, PORTFOLIO_CATEGORIES, type PortfolioItem } from "@/data/catalog";
import { usePageMeta } from "@/hooks/usePageMeta";
import { PageHero } from "@/components/PageHero";
import { CtaBand } from "@/components/CtaBand";
import { cn } from "@/utils/cn";

function Lightbox({ item, onClose }: { item: PortfolioItem; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[70] grid place-items-center bg-navy-950/90 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close preview"
        autoFocus
        className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-lg bg-white/10 text-white transition hover:bg-white/20"
      >
        <X className="h-5 w-5" />
      </button>
      <motion.figure
        initial={{ scale: 0.95, y: 10 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.95 }}
        className="max-h-full max-w-5xl"
        onClick={(e) => e.stopPropagation()}
      >
        <img src={item.image} alt={item.alt} className="max-h-[78vh] w-auto max-w-full rounded-lg object-contain" />
        <figcaption className="mt-3 text-center text-sm text-white/80">
          {item.title} · <span className="text-gold">{item.category}</span>
        </figcaption>
      </motion.figure>
    </motion.div>
  );
}

export default function Portfolio() {
  usePageMeta(
    "Print Portfolio & Gallery | Awan Printing Press, Wah Cantt",
    "A gallery of printing and branding categories: business cards, wedding invitations, packaging, stickers, banners, custom merchandise and branding designs.",
  );
  const [cat, setCat] = useState<(typeof PORTFOLIO_CATEGORIES)[number]>("All");
  const [open, setOpen] = useState<PortfolioItem | null>(null);
  const list = useMemo(() => PORTFOLIO.filter((p) => cat === "All" || p.category === cat), [cat]);

  return (
    <>
      <PageHero
        eyebrow="Portfolio"
        title="A Look at What We Print & Design."
        description="Explore the kinds of work we produce, from business cards and wedding invitations to packaging, banners and branding."
      />

      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mb-8 flex items-start gap-3 rounded-lg border border-electric/30 bg-electric/5 p-4 text-sm leading-relaxed text-navy-800">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-electric-700" />
            <p>
              These are illustrative mockups and sample visuals that show the types of work we offer. They are not photographs of completed customer orders. Real work samples can be added here on request.
            </p>
          </div>

          <div role="tablist" aria-label="Filter portfolio by category" className="flex flex-wrap gap-2.5">
            {PORTFOLIO_CATEGORIES.map((c) => (
              <button
                key={c}
                role="tab"
                aria-selected={cat === c}
                onClick={() => setCat(c)}
                className={cn(
                  "rounded-md border px-4 py-2.5 text-sm font-semibold transition",
                  cat === c ? "border-navy-900 bg-navy-900 text-white" : "border-line bg-white text-navy-900 hover:border-navy-900",
                )}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="mt-8 columns-1 gap-5 sm:columns-2 lg:columns-3">
            <AnimatePresence mode="popLayout">
              {list.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.3 }}
                  className="mb-5 break-inside-avoid"
                >
                  <button
                    type="button"
                    onClick={() => setOpen(item)}
                    aria-label={`Preview: ${item.title}`}
                    className="group relative block w-full overflow-hidden rounded-xl bg-mist text-left"
                  >
                    <div className={cn("w-full overflow-hidden", item.ratio)}>
                      <img
                        src={item.image}
                        alt={item.alt}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                    <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-navy-950/85 via-navy-950/10 to-transparent p-5 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                      <span className="text-[0.68rem] font-bold uppercase tracking-[0.2em] text-gold">{item.category}</span>
                      <span className="mt-1 font-display text-lg font-bold text-white">{item.title}</span>
                    </div>
                    <span className="glass absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-md text-navy-900">
                      <ZoomIn className="h-4 w-4" />
                    </span>
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>

      <AnimatePresence>{open && <Lightbox item={open} onClose={() => setOpen(null)} />}</AnimatePresence>

      <CtaBand title="Have a design in mind?" text="Share your idea and we will help turn it into a finished print." />
    </>
  );
}
