import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import type { Product } from "@/data/catalog";
import { quoteMessage, waLink } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./icons";

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white transition-all duration-300 hover:-translate-y-1 hover:border-navy-900/30 hover:shadow-[0_24px_45px_-22px_rgba(8,20,51,0.35)]">
      <div className="relative aspect-[4/3] overflow-hidden bg-mist">
        <img
          src={product.image}
          alt={product.alt}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <span className="glass absolute left-3 top-3 rounded-full px-3 py-1 text-[0.68rem] font-bold uppercase tracking-[0.14em] text-navy-900">
          {product.category}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="text-xl font-bold leading-snug text-navy-900">{product.name}</h3>
        <p className="mt-2 flex-1 text-[0.95rem] leading-relaxed text-slate-body">{product.description}</p>
        <p className="mt-4 text-xs font-bold uppercase tracking-[0.16em] text-electric-700">Price: Request a Quote</p>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
          <a
            href={waLink(quoteMessage(product.name))}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Request a quote for ${product.name} on WhatsApp`}
            className="inline-flex items-center gap-2 rounded-full bg-navy-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-electric-700"
          >
            <WhatsAppIcon className="h-4 w-4" /> Request a Quote
          </a>
          <Link
            to={`/contact?service=${encodeURIComponent(product.name)}`}
            className="inline-flex items-center gap-1 rounded-full px-2 py-1 text-sm font-semibold text-navy-900 underline-offset-4 hover:text-electric-700 hover:underline"
          >
            Enquiry form <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
