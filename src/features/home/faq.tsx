import { useTranslations } from "next-intl";
import { ArrowRight, ChevronDown } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";
import { SectionHeading } from "@/components/ui/section-heading";
import { whatsappLink } from "@/lib/utils";

export function Faq() {
  const t = useTranslations();
  const items = t.raw("faq.items") as { question: string; answer: string }[];

  return (
    <section id="faq" aria-labelledby="faq-heading" className="section-y scroll-mt-16">
      <div className="container-page grid gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <SectionHeading id="faq-heading" eyebrow={t("faq.eyebrow")} title={t("faq.title")} description={t("faq.description")} />
          <ButtonLink href={whatsappLink(t("wa.general"))} className="mt-8">
            {t("faq.cta")}
            <ArrowRight className="size-4" />
          </ButtonLink>
        </div>
        <div className="lg:col-span-7">
          {items.map((item) => (
            <details key={item.question} className="group border-b border-border first:border-t">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-semibold text-foreground hover:text-brand [&::-webkit-details-marker]:hidden">
                {item.question}
                <ChevronDown className="size-5 shrink-0 text-body transition-transform group-open:rotate-180" />
              </summary>
              <p className="pr-9 pb-5 text-[15px] leading-relaxed text-body">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
