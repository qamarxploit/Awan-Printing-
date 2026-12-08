import { ExternalLink, Mail, MapPin, Navigation, Phone, Clock } from "lucide-react";
import { OPENING_HOURS, SITE, SOCIALS } from "@/data/site";
import { quoteMessage, waLink } from "@/lib/whatsapp";
import { usePageMeta } from "@/hooks/usePageMeta";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { Button } from "@/components/Button";
import { EnquiryForm } from "@/components/EnquiryForm";
import { SOCIAL_ICONS, WhatsAppIcon } from "@/components/icons";

const row = "group flex items-start gap-4 rounded-xl border border-line bg-white p-4 transition hover:border-navy-900 hover:shadow-[4px_4px_0_0_var(--color-gold)]";
const iconBox = "grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-navy-900 text-gold";

export default function Contact() {
  usePageMeta(
    "Contact & Get a Quote | Awan Printing Press, Wah Cantt",
    "Contact Awan Printing Press on WhatsApp 0347-7376667, call or email, or visit City Market Plaza, New City Phase-2, Wah Cantt. Send a printing enquiry in minutes.",
  );
  return (
    <>
      <PageHero
        eyebrow="Contact / Get a Quote"
        title="LET'S BRING YOUR IDEAS TO LIFE."
        description="Have a printing project in mind? Tell us what you need and let's get started."
      />

      <section className="bg-mist py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-7">
            <div className="rounded-2xl border border-line bg-white p-6 shadow-[0_30px_60px_-40px_rgba(8,20,51,0.4)] sm:p-9">
              <h2 className="text-2xl font-extrabold text-navy-900 sm:text-3xl">Send Your Enquiry</h2>
              <p className="mb-7 mt-2 text-slate-body">Fill in the details and we will prepare a WhatsApp message to Awan Printing Press for you.</p>
              <EnquiryForm />
            </div>
          </Reveal>

          <Reveal delay={0.1} className="space-y-4 lg:col-span-5">
            <div className="rounded-2xl bg-navy-900 p-6 text-white sm:p-7">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-gold">{SITE.nameUpper}</p>
              <p className="mt-2 font-display text-xl font-bold">{SITE.tagline}</p>
              <Button href={waLink(quoteMessage("my printing project"))} external variant="whatsapp" size="lg" className="mt-5 w-full rounded-full">
                <WhatsAppIcon className="h-5 w-5" /> Chat on WhatsApp
              </Button>
            </div>

            <a href={waLink()} target="_blank" rel="noopener noreferrer" className={row}>
              <span className={iconBox}>
                <WhatsAppIcon className="h-5 w-5" />
              </span>
              <span>
                <span className="block text-xs font-bold uppercase tracking-[0.16em] text-slate-body">WhatsApp</span>
                <span className="font-display text-lg font-bold text-navy-900">{SITE.phoneDisplay}</span>
              </span>
            </a>
            <a href={`tel:${SITE.phoneTel}`} className={row}>
              <span className={iconBox}>
                <Phone className="h-5 w-5" />
              </span>
              <span>
                <span className="block text-xs font-bold uppercase tracking-[0.16em] text-slate-body">Call Us</span>
                <span className="font-display text-lg font-bold text-navy-900">{SITE.phoneDisplay}</span>
              </span>
            </a>
            <a href={`mailto:${SITE.email}`} className={row}>
              <span className={iconBox}>
                <Mail className="h-5 w-5" />
              </span>
              <span className="min-w-0">
                <span className="block text-xs font-bold uppercase tracking-[0.16em] text-slate-body">Email</span>
                <span className="break-all font-display text-base font-bold text-navy-900 sm:text-lg">{SITE.email}</span>
              </span>
            </a>
            <a href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer" className={row}>
              <span className={iconBox}>
                <MapPin className="h-5 w-5" />
              </span>
              <span>
                <span className="block text-xs font-bold uppercase tracking-[0.16em] text-slate-body">Visit Us</span>
                <span className="font-display text-base font-bold leading-snug text-navy-900 sm:text-lg">
                  {SITE.addressLine}, {SITE.addressCity}
                </span>
              </span>
            </a>
            {OPENING_HOURS && (
              <div className={row}>
                <span className={iconBox}>
                  <Clock className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-xs font-bold uppercase tracking-[0.16em] text-slate-body">Opening Hours</span>
                  <span className="font-display text-lg font-bold text-navy-900">{OPENING_HOURS}</span>
                </span>
              </div>
            )}

            <div className="rounded-xl border border-line bg-white p-4">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-body">Follow Us</p>
              <ul className="mt-3 flex flex-wrap gap-2.5">
                {SOCIALS.map((s) => {
                  const Icon = SOCIAL_ICONS[s.id];
                  return (
                    <li key={s.id}>
                      <a
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-line px-3.5 py-2 text-sm font-semibold text-navy-900 transition hover:border-navy-900 hover:bg-navy-900 hover:text-white"
                      >
                        <Icon className="h-4 w-4" /> {s.label}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Location */}
      <section className="bg-white py-16 sm:py-24" aria-labelledby="location-heading">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-4">
            <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.22em] text-electric-700">
              <span className="h-0.5 w-8 bg-electric" /> Find Us
            </p>
            <h2 id="location-heading" className="mt-4 text-3xl font-extrabold leading-tight text-navy-900 sm:text-4xl">
              Visit Awan Printing Press
            </h2>
            <address className="mt-5 text-lg not-italic leading-relaxed text-slate-body">
              <strong className="text-navy-900">{SITE.nameUpper}</strong>
              <br />
              {SITE.addressLine},
              <br />
              {SITE.addressCity}
            </address>
            <p className="mt-4 text-sm text-slate-body">Please message or call before visiting to confirm availability.</p>

            <div className="mt-7 flex flex-row items-center gap-3">
              <a
                href={SITE.mapsDirections}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-navy-900 px-4 py-3 text-xs font-bold text-white shadow-md transition hover:bg-electric-700 sm:text-sm"
              >
                <Navigation className="h-4 w-4 shrink-0" />
                <span>Get Directions</span>
              </a>
              <a
                href={SITE.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full border-2 border-navy-900 bg-white px-4 py-3 text-xs font-bold text-navy-900 transition hover:bg-mist sm:text-sm"
              >
                <ExternalLink className="h-4 w-4 shrink-0" />
                <span>Google Maps</span>
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-8">
            <div className="relative overflow-hidden rounded-2xl border border-line shadow-[0_30px_60px_-40px_rgba(8,20,51,0.5)]">
              <iframe
                title="Map showing City Market Plaza, New City Phase-2, Wah Cantt"
                src={SITE.mapsEmbed}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="block h-[22rem] w-full sm:h-[30rem]"
                allowFullScreen
              />
            </div>
            <p className="mt-3 text-xs text-slate-body">Map preview is based on the business address. Use "Google Maps" for our exact listing.</p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
