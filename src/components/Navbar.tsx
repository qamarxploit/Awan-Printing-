import { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { NAV, SITE } from "@/data/site";
import { waLink } from "@/lib/whatsapp";
import { cn } from "@/utils/cn";
import { Logo } from "./Logo";
import { Button } from "./Button";
import { WhatsAppIcon } from "./icons";

function ThreeLinesIcon({ open }: { open: boolean }) {
  return (
    <span className="flex w-5 flex-col items-center justify-center gap-1.5" aria-hidden="true">
      <span
        className={cn(
          "h-0.5 w-5 rounded-full bg-current transition-transform duration-200",
          open && "translate-y-2 rotate-45",
        )}
      />
      <span
        className={cn(
          "h-0.5 w-5 rounded-full bg-current transition-opacity duration-200",
          open && "opacity-0",
        )}
      />
      <span
        className={cn(
          "h-0.5 w-5 rounded-full bg-current transition-transform duration-200",
          open && "-translate-y-2 -rotate-45",
        )}
      />
    </span>
  );
}

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="on-dark fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
      <nav
        aria-label="Main navigation"
        className={cn(
          "glass-dark mx-auto flex h-[4.25rem] max-w-7xl items-center justify-between rounded-xl px-3 pl-3 transition-all duration-300 sm:px-4",
          scrolled ? "bg-navy-950/80 shadow-[0_18px_40px_-18px_rgba(5,13,34,0.8)]" : "shadow-[0_10px_30px_-20px_rgba(5,13,34,0.6)]",
        )}
      >
        <Logo />

        <ul className="hidden items-center gap-1 lg:flex">
          {NAV.map((l) => (
            <li key={l.to}>
              <NavLink
                to={l.to}
                end={l.to === "/"}
                className={({ isActive }) =>
                  cn(
                    "relative rounded-md px-3.5 py-2 text-[0.92rem] font-medium transition-colors",
                    isActive ? "text-white" : "text-white/65 hover:text-white",
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    {l.label}
                    <span
                      className={cn(
                        "absolute inset-x-3.5 -bottom-0.5 h-0.5 origin-left rounded bg-gold transition-transform duration-300",
                        isActive ? "scale-x-100" : "scale-x-0",
                      )}
                    />
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <Button to="/contact" size="sm" variant="gold" className="hidden sm:inline-flex">
            Get a Quote
          </Button>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid h-11 w-11 shrink-0 place-items-center rounded-lg border border-sky-300/30 bg-white/5 text-white transition hover:border-sky-300 hover:bg-white/10 lg:hidden"
          >
            <ThreeLinesIcon open={open} />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.22 }}
            className="glass-dark mx-auto mt-2 max-w-7xl rounded-xl bg-navy-950/92 p-4 lg:hidden"
          >
            <ul className="flex flex-col">
              {NAV.map((l, i) => (
                <motion.li key={l.to} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.04 * i }}>
                  <NavLink
                    to={l.to}
                    end={l.to === "/"}
                    className={({ isActive }) =>
                      cn(
                        "flex items-center justify-between border-b border-white/10 px-2 py-3.5 font-display text-xl font-bold",
                        isActive ? "text-gold" : "text-white",
                      )
                    }
                  >
                    {l.label}
                  </NavLink>
                </motion.li>
              ))}
            </ul>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <Button to="/contact" variant="gold">
                Get a Quote
              </Button>
              <Button href={waLink()} external variant="whatsapp" aria-label={`WhatsApp ${SITE.phoneDisplay}`}>
                <WhatsAppIcon className="h-5 w-5" /> WhatsApp
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
