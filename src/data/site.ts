/**
 * Single source of truth for business information.
 * Edit values here and they update across the whole website.
 */
export const SITE = {
  name: "Awan Printing Press",
  nameUpper: "AWAN PRINTING PRESS",
  tagline: "We Print Your Ideas.",
  secondary: "All Kinds of Printing & Designing Services.",
  owner: "Ubaid Ullah Awan",
  ownerTitle: "Professional Graphic Designer & Print Media Designing Expert",
  experienceYears: 5,
  phoneDisplay: "0347-7376667",
  phoneTel: "+923477376667",
  waNumber: "923477376667", // wa.me format: country code + number, no "+"
  email: "AwanPrintingPress.wah@gmail.com",
  addressLine: "City Market Plaza, New City Phase-2",
  addressCity: "Wah Cantt, Pakistan",
  domain: "awanprintingpress.info",
  mapsUrl: "https://maps.app.goo.gl/9AJsSFX9X8xceSNi7",
  // Address-based map query. No coordinates are invented.
  mapsEmbed:
    "https://www.google.com/maps?q=City+Market+Plaza,+New+City+Phase-2,+Wah+Cantt,+Pakistan&output=embed",
  mapsDirections:
    "https://www.google.com/maps/dir/?api=1&destination=City+Market+Plaza,+New+City+Phase-2,+Wah+Cantt,+Pakistan",
  areas: ["Wah Cantt", "New City Phase-2", "Taxila", "Nearby surrounding areas"],
} as const;

export const SOCIALS = [
  {
    id: "facebook",
    label: "Facebook",
    href: "https://www.facebook.com/share/1AHKxm4Y2V/",
  },
  {
    id: "instagram",
    label: "Instagram",
    href: "https://www.instagram.com/awanprintingpresswah?jplx=MWl3NHQ3NThvaHNwZw==",
  },
  {
    id: "tiktok",
    label: "TikTok",
    href: "https://www.tiktok.com/@awanprintingpress.wah?_r=1&_t=ZS-9C0RNtDvmGD",
  },
] as const;

export const NAV = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/products", label: "Products" },
  { to: "/portfolio", label: "Portfolio" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

export const MOBILE_BOTTOM_NAV = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/products", label: "Products" },
  { to: "/portfolio", label: "Portfolio" },
  { to: "/contact", label: "Contact" },
] as const;

/* ------------------ Items awaiting owner verification ------------------ */

/**
 * Opening hours: sources conflict (09:00 AM vs 10:00 AM).
 * Leave as null until confirmed, e.g. "Monday – Saturday, 10:00 AM – 8:00 PM".
 */
export const OPENING_HOURS: string | null = null;

/** Shop number appeared as "Shop #03" in one profile. Not published until verified. */
export const SHOP_NUMBER = { label: "Shop #03", verified: false };

/**
 * "Free designing with every print order" appears in the supplied business profile.
 * Scope and conditions are NOT confirmed. Set enabled:false to remove it everywhere.
 */
export const PROMO = {
  enabled: true,
  eyebrow: "Special Offer",
  headline: "Free Designing with Every Print Order",
  note: "Offer details and eligibility to be confirmed by Awan Printing Press. Message us to ask how it applies to your order.",
};

/**
 * Previously shared prices. NOT independently confirmed as current.
 * The price list is hidden until the owner verifies the figures:
 *   1) update each price, 2) set verified:true, 3) set published:true.
 */
export const PRICE_LIST = {
  published: false,
  items: [
    { name: "Shine Business Cards (1000)", price: "PKR 2,500", verified: false },
    { name: "Matte Business Cards (1000)", price: "PKR 3,000", verified: false },
    { name: "Premium UV Double-Sided (1000)", price: "PKR 5,500", verified: false },
    { name: "UV Cards (1000)", price: "PKR 6,000", verified: false },
    { name: "Student PVC Cards", price: "PKR 180 each", verified: false },
    { name: "Normal PVC Cards", price: "PKR 120 each", verified: false },
    { name: "Flyers / Posters", price: "PKR 7,999", verified: false },
  ],
};
