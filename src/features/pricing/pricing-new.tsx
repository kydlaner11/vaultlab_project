"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";
import { SectionHeading } from "@/components/ui/section-heading";
import { featureRows, pricingPlans, type Cell, type Market } from "@/content/pricing-new";
import type { Locale } from "@/i18n/routing";
import { cn, whatsappLink } from "@/lib/utils";

const copy = {
  id: { market: "Pilih wilayah harga", local: "Harga Lokal", international: "Harga Internasional", renewal: "Perpanjangan", year: "/tahun", compare: "Bandingkan semua fitur", feature: "Fitur", swipe: "Geser tabel ke samping untuk melihat semua paket." },
  en: { market: "Choose pricing region", local: "Local price", international: "International price", renewal: "Renewal", year: "/year", compare: "Compare all features", feature: "Feature", swipe: "Scroll the table sideways to see every plan." },
};

/** Fitur ringkas yang tampil di kartu */
const summaryKeys = ["pages", "design", "revision", "days"];

export function PricingNew({ headingLevel = "h2" }: { headingLevel?: "h1" | "h2" }) {
  const t = useTranslations();
  const locale = useLocale() as Locale;
  const c = copy[locale];
  const [market, setMarket] = useState<Market>(locale === "id" ? "local" : "international");
  const text = (v: Cell) => (typeof v === "string" ? v : v[locale]);

  return (
    <section id="pricing" aria-labelledby="pricing-heading" className="section-y scroll-mt-16 bg-surface-soft">
      <div className="container-page">
        <SectionHeading as={headingLevel} id="pricing-heading" eyebrow={t("pricing.eyebrow")} title={t("pricing.title")} description={t("pricing.description")} className="mx-auto text-center" />

        <div role="group" aria-label={c.market} className="mx-auto mt-8 flex w-fit gap-1 rounded-full border border-border bg-white p-1">
          {(["local", "international"] as const).map((m) => (
            <button key={m} type="button" aria-pressed={market === m} onClick={() => setMarket(m)} className={cn("rounded-full px-4 py-2 text-sm font-medium", market === m ? "bg-surface-dark text-white" : "text-body")}>
              {c[m]}
            </button>
          ))}
        </div>

        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {pricingPlans.map((plan, i) => {
            const dark = plan.popular;
            const muted = dark ? "text-on-dark-soft" : "text-body";
            const price = plan.price?.[market];
            const renewal = plan.renewal?.[market];
            return (
              <li key={plan.tier} className={cn("flex flex-col rounded-3xl border p-7", dark ? "border-transparent bg-surface-dark text-white shadow-xl" : "border-border bg-white")}>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-semibold tracking-wide uppercase">{plan.tier}</h3>
                  {dark && <span className="rounded-full bg-brand px-3 py-1 text-xs font-medium">{t("pricing.popular")}</span>}
                </div>
                <p className="mt-6 text-3xl font-semibold tracking-tight tabular-nums">{price?.main ?? "On Discuss"}</p>
                {/* <p className={cn("h-5 text-sm tabular-nums", muted)}>{price?.sub && `≈ ${price.sub}`}</p> */}
                <p className={cn("mt-2 min-h-8 text-xs tabular-nums", muted)}>
                  {renewal && `${c.renewal} ${renewal.main}${c.year}${renewal.sub ? ` (≈ ${renewal.sub})` : ""}`}
                </p>
                <dl className={cn("my-5 space-y-2 border-t pt-5 text-sm", dark ? "border-white/15" : "border-border")}>
                  {featureRows.filter((r) => summaryKeys.includes(r.key)).map((r) => (
                    <div key={r.key} className="flex justify-between gap-3">
                      <dt className={muted}>{r.label[locale]}</dt>
                      <dd className="text-right font-medium">{text(r.values[i])}</dd>
                    </div>
                  ))}
                </dl>
                <ButtonLink href={whatsappLink(t("wa.plan", { name: plan.tier, price: price?.main ?? "On Discuss" }))} variant={dark ? "light" : "primary"} className="mt-auto">
                  {plan.price ? t("pricing.choose") : t("pricing.consult")}
                  <ArrowRight className="size-4" />
                </ButtonLink>
              </li>
            );
          })}
        </ul>

        <h3 id="compare-heading" className="mt-16 text-2xl font-semibold tracking-tight">{c.compare}</h3>
        <p className={cn("mt-2 text-sm text-body lg:hidden")}>{c.swipe}</p>
        <div role="region" aria-labelledby="compare-heading" tabIndex={0} className="mt-5 overflow-x-auto rounded-3xl border border-border bg-white">
          <table className="w-full min-w-[60rem] border-separate border-spacing-0 text-center text-sm">
            <thead>
              <tr>
                <th scope="col" className="sticky left-0 z-10 border-b border-border bg-white p-4 text-left">{c.feature}</th>
                {pricingPlans.map((p) => (
                  <th key={p.tier} scope="col" className={cn("border-b border-border p-4 align-top", p.popular && "bg-surface-dark text-white")}>
                    <span className="block font-semibold">{p.tier}</span>
                    <span className="mt-1 block text-xs font-normal tabular-nums">{p.price?.[market].main ?? "On Discuss"}</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {featureRows.map((row) => (
                <tr key={row.key}>
                  <th scope="row" className="sticky left-0 z-10 w-40 border-b border-border bg-white p-4 text-left font-medium">{row.label[locale]}</th>
                  {row.values.map((v, i) => (
                    <td key={pricingPlans[i].tier} className={cn("border-b border-border p-4", pricingPlans[i].popular && "bg-surface-soft font-medium")}>{text(v)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}