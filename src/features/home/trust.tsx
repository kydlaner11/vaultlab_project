import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { BadgeDollarSign, ExternalLink, LifeBuoy, PenTool } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { founder, testimonials } from "@/content/trust";
import type { Locale } from "@/i18n/routing";

const icons = [BadgeDollarSign, ExternalLink, PenTool, LifeBuoy];

export function Trust() {
  const t = useTranslations("trust");
  const locale = useLocale() as Locale;
  const items = t.raw("items") as { title: string; description: string }[];

  return (
    <section aria-labelledby="trust-heading" className="section-y bg-surface-soft">
      <div className="container-page">
        <SectionHeading id="trust-heading" eyebrow={t("eyebrow")} title={t("title")} />
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, i) => {
            const Icon = icons[i];
            return (
              <li key={item.title} className="rounded-2xl border border-border bg-white p-6">
                <Icon className="size-6 text-brand" />
                <h3 className="mt-4 font-semibold text-foreground">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-body">{item.description}</p>
              </li>
            );
          })}
        </ul>

        {founder && (
          <figure className="mt-6 flex flex-col gap-6 rounded-2xl bg-brand-dark p-8 text-white sm:flex-row sm:items-center">
            <Image src={founder.photo} alt={founder.name} width={112} height={112} className="size-28 rounded-full object-cover" />
            <div>
              <blockquote className="text-lg leading-relaxed">{founder.message[locale]}</blockquote>
              <figcaption className="mt-3 text-sm text-on-dark-soft">{founder.name} · {founder.role[locale]}</figcaption>
            </div>
          </figure>
        )}

        {testimonials.length > 0 && (
          <>
            <h3 className="type-h3 mt-12">{t("testimonials")}</h3>
            <ul className="mt-6 grid gap-4 lg:grid-cols-3">
              {testimonials.map((item) => (
                <li key={item.name} className="rounded-2xl border border-border bg-white p-6">
                  <blockquote className="text-foreground">{item.quote[locale]}</blockquote>
                  <p className="mt-4 text-sm text-body">{item.name} · {item.company}</p>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </section>
  );
}
