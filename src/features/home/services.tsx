"use client";
import * as React from "react";
import { useTranslations } from "next-intl";
import {
  AppWindow, ArrowRight, ArrowUpRight, BarChart3, Boxes, Building2, Code, FileText, Gauge, Globe,
  LayoutDashboard, ListChecks, MousePointerClick, Search, ShoppingCart, Smartphone, Target,
  TrendingUp, Users, Wallet, type LucideIcon,
} from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";
import { SectionHeading } from "@/components/ui/section-heading";
import { cn, whatsappLink } from "@/lib/utils";

const VISIBLE_SERVICES: Service["id"][] = ["website"];

type Service = {
  id: "website" | "app" | "seo" | "ads";
  title: string;
  summary: string;
  headline: string;
  scopes: { title: string; description: string }[];
};

const icons: Record<Service["id"], { main: LucideIcon; scopes: LucideIcon[] }> = {
  website: { main: Globe, scopes: [Building2, ShoppingCart, Code, MousePointerClick] },
  app: { main: AppWindow, scopes: [LayoutDashboard, Boxes, Users, Smartphone] },
  seo: { main: Search, scopes: [ListChecks, Gauge, FileText, BarChart3] },
  ads: { main: Target, scopes: [Search, Target, Wallet, TrendingUp] },
};

export function Services() {
  const t = useTranslations();
  const services = (t.raw("services.items") as Service[]).filter((s) => VISIBLE_SERVICES.includes(s.id));
  const [index, setIndex] = React.useState(0);
  const tabs = React.useRef<(HTMLButtonElement | null)[]>([]);
  const active = services[index];
  const showTabs = services.length > 1;

  function onKeyDown(e: React.KeyboardEvent) {
    const step = ["ArrowDown", "ArrowRight"].includes(e.key) ? 1 : ["ArrowUp", "ArrowLeft"].includes(e.key) ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = (index + step + services.length) % services.length;
    setIndex(next);
    tabs.current[next]?.focus();
  }

  return (
    <section id="services" aria-labelledby="services-heading" className="section-y scroll-mt-16 bg-surface-soft">
      <div className="container-page">
        <SectionHeading id="services-heading" eyebrow={t("services.eyebrow")} title={t("services.title")} description={t("services.description")} />

        <div className={cn("mt-10 grid gap-6", showTabs && "lg:grid-cols-[20rem_minmax(0,1fr)] lg:items-start")}>
          {showTabs && (
            <div role="tablist" aria-label={t("services.choose")} onKeyDown={onKeyDown} className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 lg:mx-0 lg:flex-col lg:px-0">
              {services.map((service, i) => {
                const Icon = icons[service.id].main;
                const selected = i === index;
                return (
                  <button
                    key={service.id}
                    ref={(node) => { tabs.current[i] = node; }}
                    type="button"
                    role="tab"
                    id={`tab-${service.id}`}
                    aria-selected={selected}
                    aria-controls="service-panel"
                    tabIndex={selected ? 0 : -1}
                    onClick={() => setIndex(i)}
                    className={cn("flex shrink-0 items-center gap-3 rounded-xl border p-3 text-left transition-colors lg:items-start lg:p-4", selected ? "border-border bg-white shadow-sm" : "border-transparent hover:bg-white/60")}
                  >
                    <span className={cn("flex size-10 shrink-0 items-center justify-center rounded-lg", selected ? "bg-brand text-white" : "bg-brand-tint text-brand")}>
                      <Icon className="size-5" />
                    </span>
                    <span>
                      <span className="block text-sm font-semibold text-foreground">{service.title}</span>
                      <span className="mt-1 hidden text-sm leading-snug text-body lg:block">{service.summary}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          )}

          <div key={active.id} id="service-panel" role="tabpanel" aria-labelledby={`tab-${active.id}`} className="animate-fade-up rounded-2xl border border-border bg-white p-6 sm:p-8">
            <p className="max-w-xl text-xl leading-snug font-semibold text-balance text-foreground sm:text-2xl">{active.headline}</p>
            <p className="mt-8 text-xs font-semibold tracking-wider text-body uppercase">{t("services.includes")}</p>
            <ul className="mt-3 grid gap-4 sm:grid-cols-2">
              {active.scopes.map((scope, i) => {
                const Icon = icons[active.id].scopes[i];
                return (
                  <li key={scope.title}>
                    <a href={whatsappLink(t("wa.service", { name: scope.title }))} target="_blank" rel="noopener noreferrer" className="group flex h-full gap-3.5 rounded-xl border border-border p-4 transition hover:border-brand/40 hover:shadow-sm">
                      <Icon className="size-5 shrink-0 text-brand" />
                      <span className="flex-1">
                        <span className="flex justify-between gap-2 text-[15px] font-semibold text-foreground">
                          {scope.title}
                          <ArrowUpRight className="size-4 shrink-0 text-body group-hover:text-brand" />
                        </span>
                        <span className="mt-1 block text-sm leading-relaxed text-body">{scope.description}</span>
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
            <ButtonLink href={whatsappLink(t("wa.service", { name: active.title }))} className="mt-8">
              {t("services.cta")}
              <ArrowRight className="size-4" />
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
