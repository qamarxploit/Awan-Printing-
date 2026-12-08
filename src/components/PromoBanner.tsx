import { Scissors } from "lucide-react";
import { PROMO } from "@/data/site";
import { waLink } from "@/lib/whatsapp";
import { Reveal } from "./Reveal";
import { Button } from "./Button";
import { WhatsAppIcon } from "./icons";

/** Promotional highlight. Controlled by PROMO in src/data/site.ts (set enabled:false to hide). */
export function PromoBanner() {
  if (!PROMO.enabled) return null;
  return (
    <section aria-label="Special offer" className="bg-white py-6 sm:py-10">
      <Reveal className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="halftone-dark relative overflow-hidden rounded-xl bg-gold p-3 sm:p-4">
          <div className="relative flex flex-col items-start justify-between gap-8 rounded-lg border-2 border-dashed border-navy-900/35 px-6 py-8 sm:px-10 sm:py-10 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.24em] text-navy-900/70">
                <Scissors className="h-4 w-4" aria-hidden="true" /> {PROMO.eyebrow}
              </p>
              <h2 className="mt-3 font-display text-3xl font-extrabold uppercase leading-[1.02] text-navy-900 sm:text-5xl">
                {PROMO.headline}
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-navy-900/75 sm:text-base">{PROMO.note}</p>
            </div>
            <Button
              href={waLink(`Hello Awan Printing Press, I saw "${PROMO.headline}" on your website. Could you tell me how it applies to my order?`)}
              external
              variant="navy"
              size="lg"
              className="shrink-0"
            >
              <WhatsAppIcon className="h-5 w-5" /> Ask on WhatsApp
            </Button>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
