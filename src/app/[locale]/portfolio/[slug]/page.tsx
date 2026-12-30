import { use } from "react";
import Image from "next/image";
import { notFound } from "next/navigation";
import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { ArrowLeft, ArrowUpRight, CircleCheck } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { ButtonLink } from "@/components/ui/button-link";
import { BrowserShot } from "@/components/ui/browser-shot";
import { PageShell } from "@/features/layout/page-shell";
import { CtaBand } from "@/features/layout/cta-band";
import { projects } from "@/content/portfolio";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/seo";
import { whatsappLink } from "@/lib/utils";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/[locale]/portfolio/[slug]">) {
  const { locale, slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  return {
    ...pageMetadata({
      locale: locale as Locale,
      path: `/portfolio/${slug}`,
      title: `${project.client} — ${project.category[locale as Locale]} | Vaultlab`,
      description: project.summary[locale as Locale],
    }),
    // konsep tidak diindeks agar tidak dikira proyek klien
    ...(project.kind === "concept" && { robots: { index: false, follow: true } }),
  };
}

export default function ProjectPage({ params }: PageProps<"/[locale]/portfolio/[slug]">) {
  const { locale: rawLocale, slug } = use(params);
  const locale = rawLocale as Locale;
  setRequestLocale(locale);
  const t = useTranslations();
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();
  const alt = t("work.screenshot", { name: project.client });

  return (
    <PageShell>
      <section className="bg-surface-soft pt-28 pb-12">
        <div className="container-page">
          <Link href="/portfolio" className="inline-flex items-center gap-2 text-sm font-medium text-body hover:text-brand">
            <ArrowLeft className="size-4" /> {t("work.back")}
          </Link>
          <p className="mt-8 text-xs font-semibold tracking-wider text-brand uppercase">
            {project.category[locale]}
            {project.kind === "concept" && ` · ${t("work.conceptBadge")}`}
          </p>
          <h1 className="type-h1 mt-3 text-foreground">{project.client}</h1>
          <p className="mt-4 max-w-2xl text-lg text-body">{project.summary[locale]}</p>
          {project.kind === "client" ? (
            <ButtonLink href={project.liveUrl} className="mt-6">
              {t("work.visit")} <ArrowUpRight className="size-4" />
            </ButtonLink>
          ) : (
            <p className="mt-6 max-w-2xl rounded-xl border border-border bg-white p-4 text-sm text-foreground">{t("work.conceptNotice")}</p>
          )}
          <BrowserShot image={project.image} name={project.client} alt={alt} scroll priority sizes="(min-width: 1280px) 1200px, 100vw" className="mt-10 shadow-lg" />
        </div>
      </section>

      {project.kind === "client" && (
        <section className="section-y">
          <div className="container-page grid gap-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:gap-16">
            <div className="space-y-10">
              {(["challenge", "solution"] as const).map((key) => (
                <div key={key}>
                  <h2 className="type-h3 text-foreground">{t(`work.${key}`)}</h2>
                  <p className="mt-3 leading-relaxed text-body">{project[key][locale]}</p>
                </div>
              ))}
              <div>
                <h2 className="type-h3 text-foreground">{t("work.delivered")}</h2>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                  {project.delivered[locale].map((item) => (
                    <li key={item} className="flex gap-3 rounded-xl border border-border p-4 text-sm text-foreground">
                      <CircleCheck className="size-5 shrink-0 text-brand" /> {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <dl className="h-fit space-y-5 rounded-2xl bg-surface-soft p-6">
              {[
                [t("work.client"), project.client],
                [t("work.category"), project.category[locale]],
                [t("work.services"), project.services[locale].join(", ")],
              ].map(([term, value]) => (
                <div key={term}>
                  <dt className="text-xs font-semibold tracking-wider text-body uppercase">{term}</dt>
                  <dd className="mt-1 font-medium text-foreground">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      )}

      {project.image && (
        <section className="pb-20">
          <div className="container-page max-w-4xl">
            <h2 className="type-h3 text-foreground">{t("work.preview")}</h2>
            <div tabIndex={0} role="region" aria-label={t("work.preview")} className="mt-5 max-h-[70vh] overflow-y-auto rounded-2xl border border-border">
              <Image src={project.image} alt={alt} width={1920} height={6000} sizes="(min-width: 960px) 896px, 100vw" className="h-auto w-full" />
            </div>
          </div>
        </section>
      )}

      <CtaBand title={t("work.ctaTitle")} description={t("work.ctaDescription")} button={t("nav.cta")} href={whatsappLink(t("wa.project", { name: project.client }))} />
    </PageShell>
  );
}
