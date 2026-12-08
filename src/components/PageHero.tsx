import type { ReactNode } from "react";
import { motion } from "framer-motion";

type Props = {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  children?: ReactNode;
};

/** Compact navy hero used at the top of inner pages. */
export function PageHero({ eyebrow, title, description, children }: Props) {
  return (
    <section className="on-dark relative overflow-hidden bg-navy-900 pb-16 pt-36 text-white sm:pb-20 sm:pt-44">
      <div className="halftone absolute inset-0" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-electric/20 blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute -bottom-24 left-1/3 h-64 w-64 rounded-full bg-gold/10 blur-3xl" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.24em] text-gold"
        >
          <span className="h-0.5 w-8 bg-gold" /> {eyebrow}
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
          className="mt-5 max-w-4xl text-4xl font-extrabold leading-[1.04] sm:text-5xl lg:text-[3.8rem]"
        >
          {title}
        </motion.h1>
        {description && (
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.14 }}
            className="mt-6 max-w-2xl text-base leading-relaxed text-white/70 sm:text-lg"
          >
            {description}
          </motion.p>
        )}
        {children && <div className="mt-8">{children}</div>}
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex h-1.5" aria-hidden="true">
        <span className="flex-1 bg-navy-600" />
        <span className="flex-1 bg-electric" />
        <span className="flex-1 bg-gold" />
        <span className="flex-1 bg-white/80" />
      </div>
    </section>
  );
}
