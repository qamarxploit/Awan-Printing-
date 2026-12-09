import { SITE } from "@/data/site";
import { quoteMessage, waLink } from "@/lib/whatsapp";
import { Reveal } from "./Reveal";
import { WhatsAppIcon } from "./icons";
import { Link } from "react-router-dom";

export function CtaBand({
  title = "Have a printing project in mind?",
  text = "Tell us what you need and let's get started.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="on-dark relative overflow-hidden bg-navy-900 py-16 text-white sm:py-24">
      <div className="halftone absolute inset-0" aria-hidden="true" />
      <div className="pointer-events-none absolute -left-24 top-0 h-80 w-80 rounded-full bg-electric/20 blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-sky-400/15 blur-3xl" aria-hidden="true" />
      <Reveal className="relative mx-auto flex max-w-7xl flex-col items-start justify-between gap-7 px-5 sm:px-8 lg:flex-row lg:items-center">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">{title}</h2>
          <p className="mt-3 text-base text-white/75 sm:text-lg">{text}</p>
        </div>

        <div className="flex w-full flex-row items-center gap-3 sm:w-auto">
          <a
            href={waLink(quoteMessage("my printing project"))}
            target="_blank"
            rel="noopener noreferrer"
            className="gradient-ring inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#25D366] px-4 py-3 text-xs font-bold text-navy-950 shadow-lg shadow-[#25D366]/20 transition hover:brightness-105 sm:flex-initial sm:px-6 sm:py-3.5 sm:text-sm"
          >
            <WhatsAppIcon className="h-4 w-4 shrink-0 sm:h-5 sm:w-5" />
            <span>WhatsApp {SITE.phoneDisplay}</span>
          </a>

          <Link
            to="/contact"
            className="gradient-ring inline-flex flex-1 items-center justify-center whitespace-nowrap rounded-full bg-gold px-4 py-3 text-xs font-bold text-navy-950 shadow-lg shadow-sky-400/20 transition hover:brightness-105 sm:flex-initial sm:px-6 sm:py-3.5 sm:text-sm"
          >
            Get a Free Quote
          </Link>
        </div>
      </Reveal>
    </section>
  );
}
