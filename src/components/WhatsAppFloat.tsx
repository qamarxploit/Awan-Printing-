import { waLink, quoteMessage } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./icons";

export function WhatsAppFloat() {
  return (
    <a
      href={waLink(quoteMessage("my printing project"))}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Awan Printing Press on WhatsApp"
      className="group fixed bottom-5 right-4 z-40 flex items-center gap-2 rounded-full bg-[#1fa855] p-3.5 text-white shadow-[0_12px_30px_-8px_rgba(31,168,85,0.7)] transition hover:-translate-y-1 hover:bg-[#188a45] sm:right-6 sm:pr-5"
    >
      <WhatsAppIcon className="h-6 w-6" />
      <span className="hidden text-sm font-semibold sm:inline">WhatsApp</span>
    </a>
  );
}
