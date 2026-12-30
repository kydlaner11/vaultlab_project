import { useLocale, useTranslations } from "next-intl";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { ButtonLink } from "@/components/ui/button-link";
import { BrowserShot } from "@/components/ui/browser-shot";
import { caseStudies } from "@/content/portfolio";
import type { Locale } from "@/i18n/routing";
import { cn } from "@/lib/utils";

/** Kartu besar untuk pekerjaan klien asli. */
export function CaseStudyList({ headingLevel: Heading = "h3" }: { headingLevel?: "h2" | "h3" }) {
  const t = useTranslations("work");
  const locale = useLocale() as Locale;

  return (
    <ul className="space-y-8">
      {caseStudies.map((project, i) => (
        <li key={project.slug} className="grid items-center gap-8 rounded-3xl border border-border bg-white p-5 sm:p-8 lg:grid-cols-2 lg:gap-12">
          <Link href={`/portfolio/${project.slug}`} className={cn("block rounded-xl", i % 2 === 1 && "lg:order-2")}>
            <BrowserShot image={project.image} name={project.client} alt={t("screenshot", { name: project.client })} sizes="(min-width: 1024px) 50vw, 100vw" className="shadow-md" />
          </Link>
          <div>
            <p className="text-xs font-semibold tracking-wider text-brand uppercase">{project.category[locale]}</p>
            <Heading className="type-h3 mt-2 text-foreground">{project.client}</Heading>
            <p className="mt-3 leading-relaxed text-body">{project.summary[locale]}</p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {project.services[locale].map((service) => (
                <li key={service} className="rounded-full bg-brand-tint px-3 py-1 text-xs font-medium text-brand">{service}</li>
              ))}
            </ul>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={`/portfolio/${project.slug}`}>
                {t("read")} <ArrowRight className="size-4" />
              </ButtonLink>
              <ButtonLink href={project.liveUrl} variant="secondary">
                {t("visit")} <ArrowUpRight className="size-4" />
              </ButtonLink>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
