import { useLocale, useTranslations } from "next-intl";
import { ArrowRight, Check, ChevronDown } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";
import { SectionHeading } from "@/components/ui/section-heading";
import { pricingPlans } from "@/content/pricing";
import type { Locale } from "@/i18n/routing";
import { cn, whatsappLink } from "@/lib/utils";

export function PricingTable({ headingLevel = "h2" }: { headingLevel?: "h1" | "h2" }) {
  const t = useTranslations();
  const locale = useLocale() as Locale;

  return (
    <section id="pricing" aria-labelledby="pricing-heading" className="section-y scroll-mt-16 bg-surface-soft">
      <div className="container-page">
        <SectionHeading as={headingLevel} id="pricing-heading" eyebrow={t("pricing.eyebrow")} title={t("pricing.title")} description={t("pricing.description")} className="mx-auto text-center" />

        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:items-start">
          {pricingPlans.map((plan, i) => {
            const dark = plan.popular;
            const quote = plan.tier === "Enterprise";
            const muted = dark ? "text-on-dark-soft" : "text-body";
            const list = (features: string[]) =>
              features.map((feature) => (
                <li key={feature} className="flex gap-2 text-sm">
                  <Check className={cn("mt-0.5 size-4 shrink-0", dark ? "text-brand-light" : "text-brand")} />
                  {feature}
                </li>
              ));

            return (
              <li key={plan.tier} className={cn("flex flex-col rounded-3xl border p-7", dark ? "border-transparent bg-surface-dark text-white shadow-xl" : "border-border bg-white")}>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-sm font-semibold tracking-wide uppercase">{plan.tier}</h3>
                  {plan.popular && <span className="rounded-full bg-brand px-3 py-1 text-xs font-medium">{t("pricing.popular")}</span>}
                </div>
                <p className={cn("mt-6 h-4 text-xs", muted)}>{!quote && t("pricing.from")}</p>
                <p className="text-3xl font-semibold tracking-tight">{plan.price[locale]}</p>
                <p className={cn("mt-1 text-xs", muted)}>{plan.renewal[locale]}</p>
                <ul className="mt-6 space-y-2.5">{list(plan.highlights[locale])}</ul>
                <ButtonLink href={whatsappLink(t("wa.plan", { name: plan.tier, price: plan.price[locale] }))} variant={dark ? "light" : "primary"} className="mt-6">
                  {quote ? t("pricing.consult") : t("pricing.choose")}
                  <ArrowRight className="size-4" />
                </ButtonLink>
                <details open={plan.popular} className={cn("group mt-6 border-t pt-5", dark ? "border-white/15" : "border-border")}>
                  <summary className="flex cursor-pointer list-none items-center justify-between text-sm font-medium">
                    {t("pricing.more")}
                    <ChevronDown className="size-4 transition-transform group-open:rotate-180" />
                  </summary>
                  {i > 0 && <p className="mt-4 text-sm font-semibold">{t("pricing.previous", { name: pricingPlans[i - 1].tier })}</p>}
                  <ul className="mt-4 space-y-3">{list(plan.features[locale])}</ul>
                </details>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
