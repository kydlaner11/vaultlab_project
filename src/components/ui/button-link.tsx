import * as React from "react";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

const variants = {
  primary: "bg-brand text-white hover:bg-brand-active",
  secondary: "border border-border bg-background text-foreground hover:bg-surface-soft",
  light: "bg-white text-brand-dark hover:bg-brand-tint focus-visible:outline-white",
  "outline-light": "border border-white/30 text-white hover:bg-white/10 focus-visible:outline-white",
};

type Props = {
  href: string;
  variant?: keyof typeof variants;
  className?: string;
  children: React.ReactNode;
  onClick?: () => void;
};

/** URL http(s) dibuka di tab baru; path internal otomatis diberi prefix bahasa. */
export function ButtonLink({ href, variant = "primary", className, children, onClick }: Props) {
  const classes = cn(
    "inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-md px-5 text-[15px] font-semibold whitespace-nowrap transition-colors duration-200",
    variants[variant],
    className,
  );
  return /^https?:/.test(href) ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={classes} onClick={onClick}>
      {children}
    </a>
  ) : (
    <Link href={href} className={classes} onClick={onClick}>
      {children}
    </Link>
  );
}
