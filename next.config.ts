import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const nextConfig: NextConfig = {
  // URL sebelum dwibahasa -> permanen ke versi Indonesia, agar peringkat di Google ikut pindah.
  async redirects() {
    return ["/portfolio", "/portfolio/:slug", "/pricing", "/blog", "/blog/:slug"].map((source) => ({
      source,
      destination: `/id${source}`,
      permanent: true,
    }));
  },
};

export default createNextIntlPlugin("./src/i18n/request.ts")(nextConfig);
