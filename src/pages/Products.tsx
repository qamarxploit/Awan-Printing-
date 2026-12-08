import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Info } from "lucide-react";
import { PRODUCTS, PRODUCT_CATEGORIES } from "@/data/catalog";
import { PRICE_LIST } from "@/data/site";
import { usePageMeta } from "@/hooks/usePageMeta";
import { PageHero } from "@/components/PageHero";
import { ProductCard } from "@/components/ProductCard";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";
import { Button } from "@/components/Button";
import { CtaBand } from "@/components/CtaBand";
import { cn } from "@/utils/cn";

export default function Products() {
  usePageMeta(
    "Printing Products | Business Cards, Banners, Stickers & More | Awan Printing Press",
    "Browse premium business cards, UV cards, stickers, packaging labels, banners, standees, brochures, wedding invitations, t-shirts, mugs and stamps. Request a quote on WhatsApp.",
  );
  const [cat, setCat] = useState<(typeof PRODUCT_CATEGORIES)[number]>("All");
  const list = useMemo(
    () => PRODUCTS.filter((p) => cat === "All" || p.category === cat),
    [cat],
  );
  const priceItems = PRICE_LIST.items.filter((i) => i.verified);

  return (
    <>
      <PageHero
        eyebrow="Products"
        title="Print Products Made for Your Brand."
        description="Choose a product to start an enquiry. Every product is priced on request, so we can quote for exactly what you need."
      />

      <section className="bg-mist py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div role="tablist" aria-label="Filter products by category" className="flex flex-wrap gap-2.5">
            {PRODUCT_CATEGORIES.map((c) => (
              <button
                key={c}
                type="button"
                role="tab"
                aria-selected={cat === c}
                onClick={() => setCat(c)}
                className={cn(
                  "rounded-full border px-4 py-2 text-sm font-semibold transition",
                  cat === c
                    ? "border-navy-900 bg-navy-900 text-white shadow-sm"
                    : "border-line bg-white text-navy-900 hover:border-navy-900",
                )}
              >
                {c}
              </button>
            ))}
          </div>
          <p className="mt-4 text-sm text-slate-body" aria-live="polite">
            Showing {list.length} {list.length === 1 ? "product" : "products"}
          </p>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((p, idx) => (
              <motion.div
                key={`${cat}-${p.id}`}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: Math.min(idx * 0.04, 0.24) }}
              >
                <ProductCard product={p} />
              </motion.div>
            ))}
          </div>

          <Reveal className="mt-10 flex items-start gap-3 rounded-xl border border-line bg-white p-5 text-sm leading-relaxed text-slate-body">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-electric-700" />
            <p>
              Product images are illustrative visuals, not photographs of completed customer orders. Sizes, paper, finishes and quantities are discussed and confirmed with you when you enquire. Looking for something not listed? We handle{" "}
              <strong className="text-navy-900">all kinds of printing and designing</strong>, so just ask.
            </p>
          </Reveal>
        </div>
      </section>

      {PRICE_LIST.published && priceItems.length > 0 && (
        <section className="bg-white py-20">
          <div className="mx-auto max-w-4xl px-5 sm:px-8">
            <SectionHeading
              eyebrow="Pricing"
              title="Current Price List"
              description="Prices confirmed by Awan Printing Press. Contact us for custom quantities and requirements."
            />
            <ul className="mt-10 divide-y divide-line rounded-xl border border-line">
              {priceItems.map((i) => (
                <li key={i.name} className="flex items-center justify-between gap-4 px-5 py-4">
                  <span className="font-medium text-navy-900">{i.name}</span>
                  <span className="font-display font-bold text-electric-700">{i.price}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <Button to="/contact">Request a Quote</Button>
            </div>
          </div>
        </section>
      )}

      <CtaBand
        title="Need a quote for your order?"
        text="Send us your product, quantity and requirements and we will get back to you on WhatsApp."
      />
    </>
  );
}
