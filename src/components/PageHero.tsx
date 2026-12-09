import { Link } from "react-router-dom";
import { Reveal } from "./Reveal";

type Crumb = {
  label: string;
  to?: string;
};

export function PageHero({
  eyebrow,
  title,
  description,
  breadcrumbs = [],
}: {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumbs?: Crumb[];
}) {
  return (
    <section className="on-dark relative overflow-hidden bg-navy-900 pb-14 pt-32 text-white sm:pb-16 sm:pt-36">
      <div className="halftone absolute inset-0" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-32 top-10 h-80 w-80 rounded-full bg-electric/20 blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute -left-32 bottom-0 h-72 w-72 rounded-full bg-sky-400/15 blur-3xl" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        {breadcrumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-2 text-xs font-semibold text-white/65">
            {breadcrumbs.map((b, idx) => (
              <span key={`${b.label}-${idx}`} className="inline-flex items-center gap-2">
                {idx > 0 && <span className="text-sky-300/60">/</span>}
                {b.to ? (
                  <Link to={b.to} className="transition hover:text-gold">
                    {b.label}
                  </Link>
                ) : (
                  <span className="text-gold">{b.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}

        <Reveal className="max-w-3xl">
          <p className="glass-dark gradient-ring inline-flex items-center rounded-md px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.22em] text-gold">
            {eyebrow}
          </p>
          <h1 className="mt-5 text-4xl font-extrabold uppercase leading-[0.98] sm:text-6xl">
            {title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg">
            {description}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
