import { useEffect } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { WhatsAppFloat } from "./WhatsAppFloat";

const MOBILE_BOTTOM_ITEMS = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/products", label: "Products" },
  { to: "/portfolio", label: "Portfolio" },
  { to: "/contact", label: "Contact" },
];

function MobileBlurBottomNav() {
  const { pathname } = useLocation();

  return (
    <nav
      aria-label="Mobile quick navigation"
      className="mobile-blur-bar fixed inset-x-0 bottom-0 z-50 px-2 pb-[max(0.45rem,env(safe-area-inset-bottom))] pt-1.5 text-white shadow-2xl md:hidden"
    >
      <ul className="mx-auto grid max-w-md grid-cols-5 items-center gap-1">
        {MOBILE_BOTTOM_ITEMS.map((item) => {
          const isActive =
            item.to === "/" ? pathname === "/" : pathname === item.to || pathname.startsWith(`${item.to}/`);

          return (
            <li key={item.to}>
              <Link
                to={item.to}
                aria-current={isActive ? "page" : undefined}
                className={`gradient-ring flex flex-col items-center justify-center rounded-xl px-1.5 py-2 text-[0.7rem] font-semibold tracking-tight transition ${
                  isActive
                    ? "bg-sky-400/20 text-sky-300 shadow-inner ring-1 ring-sky-300/40"
                    : "text-white/75 hover:bg-white/10 hover:text-sky-200"
                }`}
              >
                <span className="truncate">{item.label}</span>
                <span
                  className={`mt-1 h-1 w-4 rounded-full transition-all ${
                    isActive ? "bg-sky-300 opacity-100" : "bg-sky-400/0 opacity-0"
                  }`}
                />
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
  }, [pathname]);
  return null;
}

export function Layout() {
  const { pathname } = useLocation();
  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-white pb-20 md:pb-0">
      <a
        href="#main"
        className="sr-only z-[60] rounded-md bg-gold px-4 py-2 font-semibold text-navy-900 focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <ScrollToTop />
      <Navbar />
      <main id="main" className="flex-1">
        <motion.div
          key={pathname}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
        >
          <Outlet />
        </motion.div>
      </main>
      <Footer />
      <div className="[&>a]:!bottom-20 md:[&>a]:!bottom-6 [&>button]:!bottom-20 md:[&>button]:!bottom-6 [&>div]:!bottom-20 md:[&>div]:!bottom-6">
        <WhatsAppFloat />
      </div>
      <MobileBlurBottomNav />
    </div>
  );
}
