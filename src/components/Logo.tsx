import { useId } from "react";
import { Link } from "react-router-dom";

/**
 * Primary top DP file: drop your image in `public/` as `dp.png` (or `dp.jpg` / `dp.webp`).
 * Renders a single DP image cleanly without duplicate boxes or white circles.
 */
const PUBLIC_DP_CANDIDATES = ["/dp.png", "/dp.jpg", "/dp.jpeg", "/dp.webp"];

const logoFiles = import.meta.glob("../assets/logo.{png,jpg,jpeg,webp,svg}", {
  eager: true,
  query: "?url",
  import: "default",
}) as Record<string, string>;
const logoUrl = Object.values(logoFiles)[0];

export function LogoMark({ className = "h-10 w-10" }: { className?: string }) {
  const uid = useId().replace(/:/g, "");
  return (
    <svg viewBox="140 50 950 700" className={className} role="img" aria-label="Awan Printing Press logo mark">
      <defs>
        <linearGradient id={`b${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#38bdf8" />
          <stop offset="1" stopColor="#0284c7" />
        </linearGradient>
        <linearGradient id={`m${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#0ea5e9" />
          <stop offset="1" stopColor="#0369a1" />
        </linearGradient>
        <linearGradient id={`w${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#e0f2fe" />
        </linearGradient>
        <clipPath id={`c${uid}`}>
          <rect x="140" y="50" width="950" height="685" />
        </clipPath>
      </defs>
      {/* white leg */}
      <path d="M915 470 L1055 735 L905 735 Q850 715 815 640 L778 548 Z" fill={`url(#w${uid})`} />
      {/* blue leg */}
      <path d="M570 135 L715 135 L640 290 L520 470 L370 505 Z" fill={`url(#b${uid})`} />
      {/* accent leg */}
      <path d="M715 135 L875 400 L735 425 L640 290 Z" fill={`url(#m${uid})`} />
      {/* swoosh bands */}
      <g clipPath={`url(#c${uid})`} fill="none" strokeLinecap="butt">
        <path d="M120 790 C230 570 470 500 720 462 C830 445 900 410 912 345" stroke="#38bdf8" strokeWidth="46" transform="translate(150 10)" />
        <path d="M120 790 C230 570 470 500 720 462 C830 445 900 410 912 345" stroke="#0284c7" strokeWidth="34" transform="translate(76 18)" />
        <path d="M120 790 C230 570 470 500 720 462 C830 445 900 410 912 345" stroke="#7dd3fc" strokeWidth="34" transform="translate(44 8)" />
        <path d="M120 790 C230 570 470 500 720 462 C830 445 900 410 912 345" stroke="#0ea5e9" strokeWidth="34" transform="translate(14 -4)" />
      </g>
      {/* sky-blue registration squares */}
      <rect x="838" y="138" width="76" height="70" fill="#38bdf8" />
      <rect x="912" y="66" width="86" height="72" fill="#0ea5e9" />
      <rect x="912" y="138" width="86" height="70" fill="#ffffff" stroke="#bae6fd" />
      <rect x="998" y="138" width="74" height="70" fill="#e0f2fe" />
      <rect x="912" y="208" width="86" height="72" fill="#0284c7" />
    </svg>
  );
}

export function Logo({ className = "", compact = false }: { className?: string; compact?: boolean }) {
  const initialSrc = PUBLIC_DP_CANDIDATES[0] || logoUrl;

  return (
    <Link to="/" aria-label="Awan Printing Press — home" className={`group inline-flex items-center gap-3 ${className}`}>
      {initialSrc ? (
        <span className="gradient-ring relative block h-11 w-11 shrink-0 overflow-hidden rounded-full ring-1 ring-sky-300/40">
          <img
            src={initialSrc}
            alt="Awan Printing Press"
            className="h-full w-full rounded-full object-cover"
            onError={(e) => {
              const img = e.currentTarget;
              const currentIdx = PUBLIC_DP_CANDIDATES.indexOf(img.getAttribute("src") || "");
              const nextCandidate = currentIdx >= 0 ? PUBLIC_DP_CANDIDATES[currentIdx + 1] : undefined;
              if (nextCandidate) {
                img.src = nextCandidate;
              } else if (logoUrl && img.src !== logoUrl) {
                img.src = logoUrl;
              } else {
                img.style.display = "none";
              }
            }}
          />
        </span>
      ) : (
        <span className="gradient-ring grid h-11 w-12 shrink-0 place-items-center rounded-lg bg-white/95 p-1 shadow-sm ring-1 ring-white/20">
          <LogoMark className="h-full w-full" />
        </span>
      )}

      {!compact && (
        <span className="flex flex-col leading-none">
          <span className="font-display text-[1.35rem] font-extrabold tracking-[0.06em] text-white">AWAN</span>
          <span className="mt-1 flex items-center gap-2">
            <span className="h-px w-3 bg-gold" />
            <span className="text-[0.6rem] font-semibold uppercase tracking-[0.24em] text-white/80">Printing Press</span>
          </span>
        </span>
      )}
    </Link>
  );
}
