import { useTranslations } from "next-intl";
import { ButtonLink } from "@/components/ui/button-link";
import { PageShell } from "@/features/layout/page-shell";

export default function NotFound() {
  const t = useTranslations("notFound");
  return (
    <PageShell>
      <section className="container-page flex min-h-[70vh] flex-col items-center justify-center gap-6 text-center">
        <h1 className="type-h2">{t("title")}</h1>
        <ButtonLink href="/">{t("home")}</ButtonLink>
      </section>
    </PageShell>
  );
}
