import Image from "next/image";
import { useTranslations } from "next-intl";
import { ownBrands } from "@/content/brands";

export function OwnBrands() {
  const t = useTranslations("brands");
  return (
    <section className="border-t border-border py-10">
      <div className="container-page">
        <h2 className="text-center text-sm font-medium text-body">{t("title")}</h2>
        <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-6">
          {ownBrands.map((brand) => (
            <li key={brand.name}>
              <Image src={brand.logo} alt={brand.name} width={256} height={96} className="h-8 w-auto object-contain opacity-60 grayscale" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
