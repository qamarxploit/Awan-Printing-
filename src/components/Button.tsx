import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { cn } from "@/utils/cn";

type Variant = "gold" | "navy" | "outline" | "outlineDark" | "whatsapp" | "link";

const base =
  "group inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-all duration-300 focus-visible:outline-offset-2 active:translate-y-px";

const variants: Record<Variant, string> = {
  gold: "bg-gold text-navy-950 shadow-[0_8px_24px_-8px_rgba(56,189,248,0.65)] hover:bg-gold-600 hover:text-white hover:-translate-y-0.5",
  navy: "bg-navy-900 text-white hover:bg-navy-700 hover:-translate-y-0.5 shadow-[0_8px_24px_-10px_rgba(8,20,51,0.6)]",
  outline: "border border-navy-900/20 text-navy-900 hover:border-sky-400 hover:bg-navy-900 hover:text-white",
  outlineDark: "border border-sky-300/35 text-white hover:border-sky-300 hover:bg-white/10",
  whatsapp: "bg-[#1fa855] text-white hover:bg-[#188a45] hover:-translate-y-0.5",
  link: "text-electric-700 hover:text-navy-900 px-0 py-0",
};

const sizes = {
  sm: "px-4 py-2.5 text-sm",
  md: "px-6 py-3.5 text-[0.95rem]",
  lg: "px-7 py-4 text-base",
};

type Props = {
  children: ReactNode;
  variant?: Variant;
  size?: keyof typeof sizes;
  className?: string;
  to?: string;
  href?: string;
  external?: boolean;
  onClick?: () => void;
  type?: "button" | "submit";
  disabled?: boolean;
  "aria-label"?: string;
};

export function Button({
  children,
  variant = "gold",
  size = "md",
  className,
  to,
  href,
  external,
  onClick,
  type = "button",
  disabled,
  ...rest
}: Props) {
  const cls = cn(
    "gradient-ring",
    base,
    variants[variant],
    variant !== "link" && sizes[size],
    className,
  );
  if (to) {
    return (
      <Link to={to} className={cls} aria-label={rest["aria-label"]}>
        {children}
      </Link>
    );
  }
  if (href) {
    return (
      <a
        href={href}
        className={cls}
        aria-label={rest["aria-label"]}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {children}
      </a>
    );
  }
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={cn(cls, disabled && "pointer-events-none opacity-60")}
      aria-label={rest["aria-label"]}
    >
      {children}
    </button>
  );
}
