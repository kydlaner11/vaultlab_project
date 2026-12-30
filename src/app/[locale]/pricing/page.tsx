import { use } from "react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageShell } from "@/features/layout/page-shell";
import { Faq } from "@/features/home/faq";
import { PricingNew } from "@/features/pricing/pricing-new";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[locale]/pricing">) {
  const { locale } = await params;
  const t = await getTranslations({ locale: locale as Locale, namespace: "meta" });
  return pageMetadata({ locale: locale as Locale, path: "/pricing", title: `${t("pricingTitle")} | Vaultlab`, description: t("pricingDescription") });
}

export default function PricingPage({ params }: PageProps<"/[locale]/pricing">) {
  setRequestLocale(use(params).locale as Locale);
  return (
    <PageShell>
      <div className="bg-surface-soft pt-16">
        <PricingNew headingLevel="h1" />
      </div>
      <Faq />
    </PageShell>
  );
}
