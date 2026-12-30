import { use } from "react";
import { useTranslations } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { SectionHeading } from "@/components/ui/section-heading";
import { PageShell } from "@/features/layout/page-shell";
import { CtaBand } from "@/features/layout/cta-band";
import { CaseStudyList } from "@/features/portfolio/case-study-list";
import { ConceptGrid } from "@/features/portfolio/concept-grid";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/seo";
import { whatsappLink } from "@/lib/utils";

export async function generateMetadata({ params }: PageProps<"/[locale]/portfolio">) {
  const { locale } = await params;
  const t = await getTranslations({ locale: locale as Locale, namespace: "meta" });
  return pageMetadata({ locale: locale as Locale, path: "/portfolio", title: `${t("portfolioTitle")} | Vaultlab`, description: t("portfolioDescription") });
}

export default function PortfolioPage({ params }: PageProps<"/[locale]/portfolio">) {
  const { locale } = use(params);
  setRequestLocale(locale as Locale);
  const t = useTranslations();

  return (
    <PageShell>
      <section className="bg-surface-soft pt-32 pb-16">
        <div className="container-page">
          <SectionHeading as="h1" eyebrow={t("work.eyebrow")} title={t("work.pageTitle")} description={t("work.description")} />
          <div className="mt-10">
            <CaseStudyList headingLevel="h2" />
          </div>
        </div>
      </section>
      <ConceptGrid />
      <CtaBand title={t("work.ctaTitle")} description={t("work.ctaDescription")} button={t("nav.cta")} href={whatsappLink(t("wa.general"))} />
    </PageShell>
  );
}
