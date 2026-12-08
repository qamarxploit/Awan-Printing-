import cards from "@/assets/cards.webp";
import cardsUv from "@/assets/cards-uv.webp";
import banner from "@/assets/banner.webp";
import standee from "@/assets/standee.webp";
import stickers from "@/assets/stickers.webp";
import stickerSheet from "@/assets/sticker-sheet.webp";
import labels from "@/assets/labels.webp";
import packaging from "@/assets/packaging.webp";
import brochures from "@/assets/brochures.webp";
import wedding from "@/assets/wedding.webp";
import tshirts from "@/assets/tshirts.webp";
import mugs from "@/assets/mugs.webp";
import stamps from "@/assets/stamps.webp";
import hero from "@/assets/hero.webp";

export const IMG = {
  cards, cardsUv, banner, standee, stickers, stickerSheet, labels,
  packaging, brochures, wedding, tshirts, mugs, stamps, hero,
};

/* ----------------------------- Services ----------------------------- */

export type ServiceCategory = {
  id: string;
  letter: string;
  title: string;
  short: string;
  description: string;
  items: string[];
  image: string;
  alt: string;
  position?: string;
};

export const SERVICES: ServiceCategory[] = [
  {
    id: "business",
    letter: "A",
    title: "Business & Corporate Printing",
    short: "Stationery that presents your company with consistency.",
    description:
      "Everyday business essentials, designed and printed so every document that leaves your office looks professional.",
    items: ["Visiting Cards", "Letterheads", "Envelopes", "Bill Books", "Invoice Books", "Business Stationery", "Company Profiles"],
    image: IMG.cards,
    alt: "Navy and gold printed business cards on a marble surface",
  },
  {
    id: "large-format",
    letter: "B",
    title: "Large Format Printing",
    short: "High-visibility prints for shopfronts, events and outdoors.",
    description:
      "Signage and advertising prints made to be seen from the street, the stage or the showroom floor.",
    items: ["Flex Printing", "Panaflex Printing", "Shop Sign Boards", "3D Sign Boards", "Advertising Banners", "Standee Printing", "Outdoor Advertising"],
    image: IMG.banner,
    alt: "Printed standee and wide banner in a bright showroom",
  },
  {
    id: "stickers-packaging",
    letter: "C",
    title: "Stickers & Packaging",
    short: "Labels and packaging that give products a finished look.",
    description:
      "Branded stickers, labels and packaging designs that help your product stand out on the shelf.",
    items: ["Product Labels", "Custom Stickers", "Transparent Stickers", "Bottle Labels", "Packaging Designs", "Product Branding"],
    image: IMG.stickers,
    alt: "Jars and bottles with printed labels beside a roll of round stickers",
  },
  {
    id: "marketing",
    letter: "D",
    title: "Marketing & Promotional Printing",
    short: "Printed material that carries your message to customers.",
    description:
      "From a single-page flyer to a full catalogue, printed pieces that explain what you offer clearly.",
    items: ["Flyers", "Brochures", "Posters", "Catalogues", "Restaurant Menus", "Promotional Materials"],
    image: IMG.brochures,
    alt: "Brochures, flyers and catalogues arranged on a desk",
  },
  {
    id: "wedding",
    letter: "E",
    title: "Wedding & Event Printing",
    short: "Invitations designed around your occasion.",
    description:
      "Cards for the moments that matter, designed around your names, your event and your taste.",
    items: ["Wedding Cards", "Invitation Cards", "Birthday Invitations", "Event Cards", "Customized Invitations"],
    image: IMG.wedding,
    alt: "Ivory wedding invitation with gold botanical frame and tassel",
    position: "center 40%",
  },
  {
    id: "custom",
    letter: "F",
    title: "Customized Printing",
    short: "Personalised merchandise and gifts.",
    description:
      "Put a name, logo or artwork on everyday items for your team, your customers or someone special.",
    items: ["Printed T-Shirts", "Customized Mugs", "Printed Caps", "Promotional Gifts", "Calendars", "Customized Merchandise"],
    image: IMG.tshirts,
    alt: "Custom printed navy and white t-shirts",
  },
  {
    id: "design",
    letter: "G",
    title: "Graphic Designing & Branding",
    short: "Design by a graphic designer with five years of print media experience.",
    description:
      "Your idea becomes a finished design before it goes to print, from a logo to a complete set of print media.",
    items: ["Logo Designing", "Business Branding", "Social Media Posts", "Facebook & Instagram Designs", "Advertisement Designs", "Menu Designing", "Complete Print Media Designing"],
    image: IMG.hero,
    alt: "Branded stationery set in navy, blue and gold",
  },
  {
    id: "additional",
    letter: "H",
    title: "Additional Services",
    short: "Stamps and stamp paper services.",
    description:
      "Rubber and flash stamps, plus stamp paper services through Awan Computer & Stamp Paper. Ask us about your requirement.",
    items: ["Rubber Stamps", "Flash Stamps", "Stamp Paper Services", "Awan Computer & Stamp Paper"],
    image: IMG.stamps,
    alt: "Self-inking flash stamps with black bodies and red rings",
  },
];

/* ----------------------------- Products ----------------------------- */

export type ProductCategory =
  | "Business"
  | "Large Format"
  | "Stickers & Packaging"
  | "Marketing"
  | "Wedding"
  | "Custom & Gifts"
  | "Stamps";

export type Product = {
  id: string;
  name: string;
  category: ProductCategory;
  description: string;
  image: string;
  alt: string;
  featured?: boolean;
};

export const PRODUCT_CATEGORIES: ("All" | ProductCategory)[] = [
  "All", "Business", "Large Format", "Stickers & Packaging", "Marketing", "Wedding", "Custom & Gifts", "Stamps",
];

export const PRODUCTS: Product[] = [
  { id: "business-cards", name: "Premium Business Cards", category: "Business", description: "Make a sharp first impression with professionally designed and printed business cards.", image: IMG.cards, alt: "Premium navy and gold business cards", featured: true },
  { id: "uv-cards", name: "Double-Sided UV Cards", category: "Business", description: "Cards printed on both sides with a UV finish. Ask us which options suit your design.", image: IMG.cardsUv, alt: "Double-sided card with gold detailing", featured: true },
  { id: "stickers", name: "Custom Product Stickers", category: "Stickers & Packaging", description: "Custom stickers for products, packaging and promotions.", image: IMG.stickerSheet, alt: "Sheet and roll of printed round stickers", featured: true },
  { id: "labels", name: "Packaging Labels", category: "Stickers & Packaging", description: "Branded labels that give packaged products a professional finish.", image: IMG.labels, alt: "Bottles and jars with printed labels", featured: true },
  { id: "banners", name: "Flex & Advertising Banners", category: "Large Format", description: "Eye-catching banners for shops, events and promotions.", image: IMG.banner, alt: "Large printed advertising banner", featured: true },
  { id: "standee", name: "Standee Printing", category: "Large Format", description: "Stand-up banners for counters, events and showrooms.", image: IMG.standee, alt: "Printed roll-up standee banner" },
  { id: "brochures", name: "Brochures & Flyers", category: "Marketing", description: "Marketing prints that explain your offer clearly.", image: IMG.brochures, alt: "Printed brochures and flyers" },
  { id: "wedding", name: "Wedding Invitations", category: "Wedding", description: "Invitation cards designed around your event and your taste.", image: IMG.wedding, alt: "Ivory and gold wedding invitation", featured: true },
  { id: "tshirts", name: "Custom Printed T-Shirts", category: "Custom & Gifts", description: "T-shirts printed with your artwork, logo or message.", image: IMG.tshirts, alt: "Custom printed t-shirts", featured: true },
  { id: "mugs", name: "Promotional Mugs", category: "Custom & Gifts", description: "Personalised mugs for gifts, teams and promotions.", image: IMG.mugs, alt: "Customized printed mugs", featured: true },
  { id: "stamps", name: "Rubber & Flash Stamps", category: "Stamps", description: "Rubber and flash stamps made for your name, business or office.", image: IMG.stamps, alt: "Flash stamps with crystal handles" },
];

/* ----------------------------- Process ----------------------------- */

export const PROCESS = [
  { n: "01", title: "Share Your Idea", text: "Send us your printing requirements on WhatsApp or in person." },
  { n: "02", title: "Discuss Your Design", text: "We talk through your requirements and the design direction." },
  { n: "03", title: "Approve Your Design", text: "You review and approve the design before anything is printed." },
  { n: "04", title: "Get Your Print Order", text: "Printing is completed and collection or delivery is arranged." },
];

/* ----------------------------- Portfolio ----------------------------- */

export type PortfolioCategory = "Business Cards" | "Wedding" | "Packaging" | "Stickers" | "Banners" | "Merchandise" | "Branding";
export const PORTFOLIO_CATEGORIES: ("All" | PortfolioCategory)[] = [
  "All", "Business Cards", "Wedding", "Packaging", "Stickers", "Banners", "Merchandise", "Branding",
];

export type PortfolioItem = {
  id: string;
  title: string;
  category: PortfolioCategory;
  image: string;
  alt: string;
  ratio: string; // tailwind aspect class
};

export const PORTFOLIO: PortfolioItem[] = [
  { id: "p1", title: "Wedding invitation with gold detailing", category: "Wedding", image: IMG.wedding, alt: "Ivory wedding invitation with gold frame", ratio: "aspect-[2/3]" },
  { id: "p2", title: "Business cards, navy & gold", category: "Business Cards", image: IMG.cards, alt: "Navy and gold business cards", ratio: "aspect-[3/2]" },
  { id: "p3", title: "Product labels and stickers", category: "Stickers", image: IMG.stickers, alt: "Labelled jars with sticker roll", ratio: "aspect-[3/2]" },
  { id: "p4", title: "Standee and wide banner", category: "Banners", image: IMG.banner, alt: "Printed standee and banner", ratio: "aspect-[3/2]" },
  { id: "p5", title: "Custom printed t-shirts", category: "Merchandise", image: IMG.tshirts, alt: "Printed t-shirts", ratio: "aspect-[6/5]" },
  { id: "p6", title: "Branded packaging", category: "Packaging", image: IMG.packaging, alt: "Printed packaging boxes and bags", ratio: "aspect-[3/2]" },
  { id: "p7", title: "Complete stationery identity", category: "Branding", image: IMG.hero, alt: "Branded stationery set", ratio: "aspect-[3/2]" },
  { id: "p8", title: "Personalised mugs", category: "Merchandise", image: IMG.mugs, alt: "Printed mugs", ratio: "aspect-[6/5]" },
  { id: "p9", title: "Brochures and catalogues", category: "Branding", image: IMG.brochures, alt: "Brochures and flyers", ratio: "aspect-[3/2]" },
  { id: "p10", title: "Double-sided card detail", category: "Business Cards", image: IMG.cardsUv, alt: "Double-sided card with gold foil", ratio: "aspect-[4/3]" },
  { id: "p11", title: "Flash stamps", category: "Merchandise", image: IMG.stamps, alt: "Flash stamps", ratio: "aspect-[3/2]" },
  { id: "p12", title: "Bottle and jar labels", category: "Packaging", image: IMG.labels, alt: "Bottles with printed labels", ratio: "aspect-[2/1]" },
];
