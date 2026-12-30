import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";

export function CtaBand({ title, description, button, href }: { title: string; description: string; button: string; href: string }) {
  return (
    <section className="bg-brand-dark py-16 text-white">
      <div className="container-page flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-center">
        <div>
          <h2 className="type-h3 text-balance">{title}</h2>
          <p className="mt-2 text-on-dark-soft">{description}</p>
        </div>
        <ButtonLink href={href} variant="light">
          {button}
          <ArrowRight className="size-4" />
        </ButtonLink>
      </div>
    </section>
  );
}
