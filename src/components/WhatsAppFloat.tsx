import { waLink, quoteMessage } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./icons";

export function WhatsAppFloat() {
  return (
    <a
      href={waLink(quoteMessage("my printing project"))}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Awan Printing Press on WhatsApp"
      className="fixed bottom-20 right-4 z-40 inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#1fa855] text-white shadow-[0_12px_30px_-8px_rgba(31,168,85,0.75)] ring-2 ring-sky-300/70 transition hover:-translate-y-1 hover:bg-[#188a45] md:bottom-6 md:right-6 md:h-auto md:w-auto md:gap-2 md:px-5 md:py-3.5"
    >
      <WhatsAppIcon className="h-6 w-6 shrink-0" />
      <span className="hidden text-sm font-semibold md:inline">WhatsApp</span>
    </a>
  );
}
