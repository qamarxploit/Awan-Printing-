import { useId } from "react";
import { Link } from "react-router-dom";

/**
 * To use the original logo artwork: drop the file at src/assets/logo.png
 * (or .webp/.jpg/.svg). It will be picked up automatically and used in place
 * of the vector recreation below.
 */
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
          <stop offset="0" stopColor="#00e5ff" />
          <stop offset="1" stopColor="#0b4fc4" />
        </linearGradient>
        <linearGradient id={`m${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#c4007a" />
          <stop offset="1" stopColor="#ff12a8" />
        </linearGradient>
        <linearGradient id={`w${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#dfe5ee" />
        </linearGradient>
        <clipPath id={`c${uid}`}>
          <rect x="140" y="50" width="950" height="685" />
        </clipPath>
      </defs>
      {/* white leg */}
      <path d="M915 470 L1055 735 L905 735 Q850 715 815 640 L778 548 Z" fill={`url(#w${uid})`} />
      {/* blue leg */}
      <path d="M570 135 L715 135 L640 290 L520 470 L370 505 Z" fill={`url(#b${uid})`} />
      {/* magenta leg (as in the original logo) */}
      <path d="M715 135 L875 400 L735 425 L640 290 Z" fill={`url(#m${uid})`} />
      {/* swoosh bands */}
      <g clipPath={`url(#c${uid})`} fill="none" strokeLinecap="butt">
        <path d="M120 790 C230 570 470 500 720 462 C830 445 900 410 912 345" stroke="#29b6f6" strokeWidth="46" transform="translate(150 10)" />
        <path d="M120 790 C230 570 470 500 720 462 C830 445 900 410 912 345" stroke="#e61e0a" strokeWidth="34" transform="translate(76 18)" />
        <path d="M120 790 C230 570 470 500 720 462 C830 445 900 410 912 345" stroke="#ff8a00" strokeWidth="34" transform="translate(44 8)" />
        <path d="M120 790 C230 570 470 500 720 462 C830 445 900 410 912 345" stroke="#ffd000" strokeWidth="34" transform="translate(14 -4)" />
      </g>
      {/* CMYK registration squares */}
      <rect x="838" y="138" width="76" height="70" fill="#19b5f5" />
      <rect x="912" y="66" width="86" height="72" fill="#ffb300" />
      <rect x="912" y="138" width="86" height="70" fill="#ffffff" stroke="#e5e9f0" />
      <rect x="998" y="138" width="74" height="70" fill="#eef1f6" />
      <rect x="912" y="208" width="86" height="72" fill="#ff0f9f" />
    </svg>
  );
}

export function Logo({ className = "", compact = false }: { className?: string; compact?: boolean }) {
  return (
    <Link to="/" aria-label="Awan Printing Press — home" className={`group inline-flex items-center gap-3 ${className}`}>
      {logoUrl ? (
        <img src={logoUrl} alt="Awan Printing Press" className="h-11 w-auto" />
      ) : (
        <>
          <span className="grid h-11 w-12 shrink-0 place-items-center rounded-lg bg-white/95 p-1 shadow-sm ring-1 ring-white/20">
            <LogoMark className="h-full w-full" />
          </span>
          {!compact && (
            <span className="flex flex-col leading-none">
              <span className="font-display text-[1.35rem] font-extrabold tracking-[0.06em] text-white">AWAN</span>
              <span className="mt-1 flex items-center gap-2">
                <span className="h-px w-3 bg-gold" />
                <span className="text-[0.6rem] font-semibold uppercase tracking-[0.24em] text-white/80">Printing Press</span>
              </span>
            </span>
          )}
        </>
      )}
    </Link>
  );
}
