"use client";
import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { cn } from "@/lib/utils";

export function LanguageSwitcher({ onDark }: { onDark: boolean }) {
  const active = useLocale();
  const pathname = usePathname();
  const t = useTranslations("nav");

  return (
    <div role="group" aria-label={t("language")} className={cn("flex rounded-md border p-0.5", onDark ? "border-white/30" : "border-border")}>
      {routing.locales.map((locale) => (
        <Link
          key={locale}
          href={pathname}
          locale={locale}
          hrefLang={locale}
          aria-current={locale === active ? "true" : undefined}
          className={cn(
            "rounded px-2.5 py-1 text-xs font-bold uppercase",
            locale === active
              ? onDark ? "bg-white text-brand-dark" : "bg-brand text-white"
              : onDark ? "text-white/80 hover:text-white" : "text-body hover:text-foreground",
          )}
        >
          {locale}
        </Link>
      ))}
    </div>
  );
}
