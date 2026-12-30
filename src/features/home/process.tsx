import { useTranslations } from "next-intl";
import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";
import { SectionHeading } from "@/components/ui/section-heading";
import { whatsappLink } from "@/lib/utils";

export function Process() {
  const t = useTranslations();
  const steps = t.raw("process.steps") as { title: string; description: string; result: string }[];

  return (
    <section id="process" aria-labelledby="process-heading" className="section-y scroll-mt-16">
      <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <SectionHeading id="process-heading" eyebrow={t("process.eyebrow")} title={t("process.title")} description={t("process.description")} />
            <ButtonLink href={whatsappLink(t("wa.general"))} variant="secondary" className="mt-8">
              {t("process.cta")}
              <ArrowRight className="size-4" />
            </ButtonLink>
          </div>
        </div>
        <ol className="lg:col-span-7">
          {steps.map((step, i) => (
            <li key={step.title} className="relative flex gap-5 pb-8 last:pb-0">
              {i < steps.length - 1 && <span aria-hidden="true" className="absolute top-10 bottom-0 left-5 w-px bg-border" />}
              <span aria-hidden="true" className="flex size-10 shrink-0 items-center justify-center rounded-full bg-brand text-sm font-semibold text-white">{i + 1}</span>
              <div className="flex-1 rounded-xl border border-border p-5">
                <h3 className="text-lg font-semibold text-foreground">{step.title}</h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-body">{step.description}</p>
                <p className="mt-3 text-sm text-foreground">
                  <span className="font-semibold text-brand">{t("process.result")}:</span> {step.result}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
