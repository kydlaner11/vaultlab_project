import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { BrowserShot } from "@/components/ui/browser-shot";
import { concepts } from "@/content/portfolio";
import type { Locale } from "@/i18n/routing";

export function ConceptGrid() {
  const t = useTranslations("work");
  const locale = useLocale() as Locale;

  return (
    <section aria-labelledby="concepts-heading" className="section-y">
      <div className="container-page">
        <h2 id="concepts-heading" className="type-h3 text-foreground">{t("conceptsTitle")}</h2>
        <p className="mt-2 max-w-xl text-body">{t("conceptsDescription")}</p>
        <ul className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {concepts.map((project) => (
            <li key={project.slug}>
              <Link href={`/portfolio/${project.slug}`} className="group block rounded-xl">
                <BrowserShot image={project.image} name={project.client} alt={t("screenshot", { name: project.client })} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="transition group-hover:shadow-md" />
                <div className="mt-4 flex items-center gap-2">
                  <h3 className="font-semibold text-foreground group-hover:text-brand">{project.client}</h3>
                  <span className="rounded-full border border-border px-2.5 py-0.5 text-xs text-body">{t("conceptBadge")}</span>
                </div>
                <p className="mt-1 text-sm text-body">{project.summary[locale]}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
