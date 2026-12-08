import { SITE } from "@/data/site";

/** Build a wa.me link for the business number with an optional prefilled message. */
export function waLink(message?: string): string {
  const base = `https://wa.me/${SITE.waNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export function quoteMessage(item: string): string {
  return `Hello Awan Printing Press, I would like to request a quote for: ${item}.`;
}

export type EnquiryFields = {
  name: string;
  service: string;
  quantity: string;
  message: string;
};

export function enquiryMessage(f: EnquiryFields): string {
  return [
    "*New Enquiry — Awan Printing Press*",
    "",
    `*Name:* ${f.name}`,
    `*Product / Service:* ${f.service}`,
    `*Quantity:* ${f.quantity}`,
    "",
    "*Requirements:*",
    f.message,
  ].join("\n");
}

/** Strip control characters and collapse excessive whitespace. */
export function clean(value: string): string {
  // eslint-disable-next-line no-control-regex
  return value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").replace(/[ \t]{2,}/g, " ").trim();
}

export type FieldErrors = Partial<Record<keyof EnquiryFields, string>>;

export function validateEnquiry(f: EnquiryFields): FieldErrors {
  const e: FieldErrors = {};
  if (f.name.length < 2) e.name = "Please enter your name (at least 2 characters).";
  else if (f.name.length > 60) e.name = "Name is too long (60 characters max).";
  if (!f.service) e.service = "Please choose a product or service.";
  if (!f.quantity) e.quantity = "Please tell us the quantity you need.";
  else if (f.quantity.length > 40) e.quantity = "Quantity is too long (40 characters max).";
  if (f.message.length < 10) e.message = "Please describe your requirements (at least 10 characters).";
  else if (f.message.length > 800) e.message = "Message is too long (800 characters max).";
  return e;
}
