import { use } from "react";
import { useTranslations } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";
import { SectionHeading } from "@/components/ui/section-heading";
import { PageShell } from "@/features/layout/page-shell";
import { Hero } from "@/features/home/hero";
import { Services } from "@/features/home/services";
import { Process } from "@/features/home/process";
import { Trust } from "@/features/home/trust";
import { Faq } from "@/features/home/faq";
import { OwnBrands } from "@/features/home/own-brands";
import { CaseStudyList } from "@/features/portfolio/case-study-list";
import { PricingTable } from "@/features/pricing/pricing-table";
import { PricingNew } from "@/features/pricing/pricing-new";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  const t = await getTranslations({ locale: locale as Locale, namespace: "meta" });
  return pageMetadata({ locale: locale as Locale, path: "", title: t("title"), description: t("description") });
}

export default function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale } = use(params);
  setRequestLocale(locale as Locale);
  const t = useTranslations("work");

  return (
    <PageShell>
      <Hero />
      {/* bukti kerja tampil paling awal */}
      <section aria-labelledby="work-heading" className="section-y">
        <div className="container-page">
          <SectionHeading id="work-heading" eyebrow={t("eyebrow")} title={t("title")} description={t("description")} />
          <div className="mt-10">
            <CaseStudyList />
          </div>
          <div className="mt-10 flex justify-center">
            <ButtonLink href="/portfolio" variant="secondary">
              {t("all")} <ArrowRight className="size-4" />
            </ButtonLink>
          </div>
        </div>
      </section>
      <Services />
      <Process />
      <Trust />
      <PricingNew />
      <Faq />
      {/* <OwnBrands /> */}
    </PageShell>
  );
}
