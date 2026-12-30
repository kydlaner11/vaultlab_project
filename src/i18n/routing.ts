import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["id", "en"],
  defaultLocale: "id",
  localePrefix: "always",
  // hreflang diatur lewat metadata halaman (lib/seo.ts)
  alternateLinks: false,
});

export type Locale = (typeof routing.locales)[number];
