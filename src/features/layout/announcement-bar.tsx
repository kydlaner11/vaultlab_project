"use client";
import * as React from "react";
import { useTranslations } from "next-intl";
import { Flame } from "lucide-react";
import { promoConfig } from "@/config/site";
import { whatsappLink } from "@/lib/utils";

const DAY = 86_400_000;

// Dihitung di browser saja: server tidak pernah merender promo yang sudah lewat.
const subscribe = (onChange: () => void) => {
  const timer = setInterval(onChange, 60_000);
  return () => clearInterval(timer);
};
const getDaysLeft = () =>
  promoConfig.active ? Math.max(Math.ceil((Date.parse(promoConfig.endDate) - Date.now()) / DAY), 0) : 0;

export function AnnouncementBar() {
  const t = useTranslations();
  const daysLeft = React.useSyncExternalStore(subscribe, getDaysLeft, () => 0);
  if (daysLeft === 0) return null;

  return (
    <a
      href={whatsappLink(t("wa.promo"))}
      target="_blank"
      rel="noopener noreferrer"
      className="flex flex-wrap items-center justify-center gap-x-3 bg-linear-to-r from-red-600 via-orange-500 to-red-600 px-4 py-2 text-center text-xs font-semibold text-white sm:text-sm"
    >
      <Flame className="size-4" aria-hidden="true" />
      {t("promo.headline")} -{promoConfig.discountPercent}%
      <span className="opacity-80">{t("promo.ends", { days: daysLeft })}</span>
      <span className="underline underline-offset-2">{t("promo.cta")}</span>
    </a>
  );
}
