import { useLocale, useTranslations } from "next-intl";
import { ArrowRight, ArrowUpRight, CalendarCheck, CircleCheck } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";
import { BrowserShot } from "@/components/ui/browser-shot";
import { TechMarquee } from "@/components/ui/tech-marquee";
import { caseStudies } from "@/content/portfolio";
import type { Locale } from "@/i18n/routing";
import { whatsappLink } from "@/lib/utils";
import { HeroGlow } from "./hero-glow";

export function Hero() {
  const t = useTranslations();
  const locale = useLocale() as Locale;
  const featured = caseStudies[0];

  return (
    <section className="relative overflow-hidden bg-linear-to-b from-brand to-brand-dark pt-32 pb-16 sm:pt-40 lg:pb-24">
      <HeroGlow />
      <div className="container-page relative grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
        <div className="min-w-0 animate-fade-up">
          <h1 className="type-h1 max-w-xl text-balance text-white">
            {t("hero.titleStart")}{" "}
            <span className="underline decoration-red-500 decoration-[3px] underline-offset-[10px]">{t("hero.titleAccent")}</span>{" "}
            {t("hero.titleEnd")}
          </h1>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-on-dark-soft sm:text-lg">{t("hero.description")}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={whatsappLink(t("wa.general"))} variant="light">
              {t("hero.primary")}
              <CalendarCheck className="size-4" />
            </ButtonLink>
            <ButtonLink href="/portfolio" variant="outline-light">
              {t("hero.secondary")}
              <ArrowRight className="size-4" />
            </ButtonLink>
          </div>
          <ul className="mt-8 flex flex-col gap-2 text-sm text-on-dark-soft sm:flex-row sm:flex-wrap sm:gap-x-6">
            {(t.raw("hero.points") as string[]).map((point) => (
              <li key={point} className="flex items-center gap-2">
                <CircleCheck className="size-4 text-brand-light" />
                {point}
              </li>
            ))}
          </ul>
        </div>

        <div className="min-w-0 animate-fade-up [animation-delay:150ms]">
          <BrowserShot
            image={featured.image}
            name="billionscoffee.co.id"
            alt={t("work.screenshot", { name: featured.client })}
            scroll
            priority
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="shadow-2xl"
          />
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-sm text-on-dark-soft">
            <p>
              {t("hero.realWork")}: <span className="font-semibold text-white">{featured.client}</span> · {featured.category[locale]}
            </p>
            <a href={featured.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-semibold text-white underline-offset-4 hover:underline">
              {t("hero.visit")}
              <ArrowUpRight className="size-4" />
            </a>
          </div>
        </div>
      </div>

      <div className="container-page relative mt-12">
        <div className="rounded-2xl bg-white px-5 py-5 shadow-xl">
          <p className="text-sm text-body">{t("hero.tech")}</p>
          <TechMarquee className="mt-4" />
        </div>
      </div>
    </section>
  );
}
