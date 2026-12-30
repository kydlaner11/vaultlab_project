"use client";
import * as React from "react";
import { useTranslations } from "next-intl";
import { ArrowRight, Menu, X } from "lucide-react";
import { Link, usePathname } from "@/i18n/navigation";
import { ButtonLink } from "@/components/ui/button-link";
import { siteConfig } from "@/config/site";
import { cn, whatsappLink } from "@/lib/utils";
import { AnnouncementBar } from "./announcement-bar";
import { LanguageSwitcher } from "./language-switcher";

const items = [
  { key: "home", href: "/" },
  { key: "services", href: "/#services" },
  { key: "portfolio", href: "/portfolio" },
  { key: "pricing", href: "/pricing" },
  { key: "blog", href: "/blog" },
] as const;

const subscribeScroll = (onChange: () => void) => {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
};

export function Navbar() {
  const t = useTranslations();
  const pathname = usePathname();
  const [open, setOpen] = React.useState(false);
  const scrolled = React.useSyncExternalStore(subscribeScroll, () => window.scrollY > 8, () => false);
  // Transparan hanya di atas hero biru pada beranda.
  const onDark = pathname === "/" && !scrolled && !open;

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : !href.includes("#") && pathname.startsWith(href);

  const links = (mobile: boolean) =>
    items.map(({ key, href }) => (
      <li key={key}>
        <Link
          href={href}
          onClick={() => setOpen(false)}
          aria-current={isActive(href) ? "page" : undefined}
          className={cn(
            "block rounded-md font-medium transition-colors",
            mobile ? "py-3 text-base" : "px-3 py-2 text-sm",
            onDark && !mobile
              ? isActive(href) ? "text-white" : "text-white/80 hover:text-white"
              : isActive(href) ? "text-brand" : "text-body hover:text-foreground",
          )}
        >
          {t(`nav.${key}`)}
        </Link>
      </li>
    ));

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {!scrolled && <AnnouncementBar />}
      <div className={cn("border-b transition-colors duration-300", onDark ? "border-transparent" : "border-border bg-background", scrolled && "shadow-sm")}>
        <nav aria-label={t("nav.main")} className="container-page flex h-16 items-center justify-between gap-4">
          <div className="flex items-center gap-8">
            <Link href="/" className={cn("text-xl font-bold tracking-tight", onDark ? "text-white" : "text-brand-dark")}>
              {siteConfig.name.toLowerCase()}.
            </Link>
            <ul className="hidden items-center gap-1 lg:flex">{links(false)}</ul>
          </div>

          <div className="flex items-center gap-3">
            <LanguageSwitcher onDark={onDark} />
            <ButtonLink href={whatsappLink(t("wa.general"))} variant={onDark ? "light" : "primary"} className="hidden h-10 text-sm lg:inline-flex">
              {t("nav.cta")}
              <ArrowRight className="size-4" />
            </ButtonLink>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? t("nav.close") : t("nav.open")}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className={cn("-mr-2 flex size-11 items-center justify-center rounded-md lg:hidden", onDark ? "text-white" : "text-foreground")}
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </nav>

        {open && (
          <div id="mobile-menu" className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-border lg:hidden">
            <div className="container-page py-4">
              <ul>{links(true)}</ul>
              <ButtonLink href={whatsappLink(t("wa.general"))} className="mt-4 w-full">
                {t("nav.cta")}
                <ArrowRight className="size-4" />
              </ButtonLink>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
