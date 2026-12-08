import { Link } from "react-router-dom";
import { Mail, MapPin, Phone } from "lucide-react";
import { NAV, SITE, SOCIALS } from "@/data/site";
import { waLink } from "@/lib/whatsapp";
import { Logo } from "./Logo";
import { SOCIAL_ICONS, WhatsAppIcon } from "./icons";

const FOOTER_SERVICES = [
  { label: "Printing", to: "/services" },
  { label: "Designing", to: "/services" },
  { label: "Branding", to: "/services" },
  { label: "Packaging", to: "/services" },
  { label: "Advertising", to: "/services" },
];

export function Footer() {
  const year = new Date().getFullYear();
  const link = "text-white/65 transition-colors hover:text-gold";
  return (
    <footer className="on-dark relative overflow-hidden bg-navy-950 text-white">
      <div className="halftone absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="relative h-1.5 w-full bg-gradient-to-r from-navy-700 via-electric to-gold" aria-hidden="true" />

      <div className="relative mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Logo />
          <p className="mt-6 font-display text-2xl font-bold text-gold">{SITE.tagline}</p>
          <p className="mt-3 max-w-sm leading-relaxed text-white/65">
            Printing, graphic designing, branding and advertising services in Wah Cantt, from business essentials to creative custom prints.
          </p>
          <div className="mt-6 flex gap-3">
            {SOCIALS.map((s) => {
              const Icon = SOCIAL_ICONS[s.id];
              return (
                <a
                  key={s.id}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Awan Printing Press on ${s.label}`}
                  className="grid h-11 w-11 place-items-center rounded-lg border border-white/15 text-white/80 transition hover:-translate-y-0.5 hover:border-gold hover:bg-gold hover:text-navy-900"
                >
                  <Icon className="h-5 w-5" />
                </a>
              );
            })}
          </div>
        </div>

        <div className="grid gap-10 sm:grid-cols-3 lg:col-span-8">
          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.22em] text-gold">Quick Links</h3>
            <ul className="mt-5 space-y-3">
              {NAV.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className={link}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.22em] text-gold">Services</h3>
            <ul className="mt-5 space-y-3">
              {FOOTER_SERVICES.map((l) => (
                <li key={l.label}>
                  <Link to={l.to} className={link}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.22em] text-gold">Contact</h3>
            <ul className="mt-5 space-y-4 text-[0.95rem]">
              <li>
                <a href={`tel:${SITE.phoneTel}`} className={`${link} flex items-start gap-3`}>
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-electric" /> {SITE.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={waLink()} target="_blank" rel="noopener noreferrer" className={`${link} flex items-start gap-3`}>
                  <WhatsAppIcon className="mt-0.5 h-4 w-4 shrink-0 text-electric" /> WhatsApp us
                </a>
              </li>
              <li>
                <a href={`mailto:${SITE.email}`} className={`${link} flex items-start gap-3 break-all`}>
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-electric" /> {SITE.email}
                </a>
              </li>
              <li>
                <a href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer" className={`${link} flex items-start gap-3`}>
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-electric" />
                  <span>
                    {SITE.addressLine},<br />
                    {SITE.addressCity}
                  </span>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="relative border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-6 text-sm text-white/55 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>© {year} Awan Printing Press. All Rights Reserved.</p>
          <p className="tracking-[0.18em]">PRINTING • DESIGNING • BRANDING</p>
        </div>
      </div>
    </footer>
  );
}
