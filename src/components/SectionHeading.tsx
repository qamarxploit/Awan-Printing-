import type { ReactNode } from "react";
import { cn } from "@/utils/cn";
import { Reveal } from "./Reveal";

type Props = {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  tone?: "light" | "dark";
  align?: "left" | "center";
  className?: string;
};

export function SectionHeading({ eyebrow, title, description, tone = "light", align = "left", className }: Props) {
  const dark = tone === "dark";
  return (
    <Reveal className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      <p className={cn("flex items-center gap-3 text-xs font-bold uppercase tracking-[0.22em]", align === "center" && "justify-center", dark ? "text-gold" : "text-electric-700")}>
        <span className={cn("h-0.5 w-8", dark ? "bg-gold" : "bg-electric")} />
        {eyebrow}
      </p>
      <h2 className={cn("mt-4 text-3xl font-extrabold leading-[1.08] sm:text-4xl lg:text-[2.9rem]", dark ? "text-white" : "text-navy-900")}>
        {title}
      </h2>
      {description && (
        <p className={cn("mt-5 text-base leading-relaxed sm:text-lg", dark ? "text-white/70" : "text-slate-body")}>{description}</p>
      )}
    </Reveal>
  );
}
