import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { blogPosts } from "@/content/blog";
import { caseStudies } from "@/content/portfolio";
import { routing } from "@/i18n/routing";
import { languageAlternates } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/portfolio",
    "/pricing",
    "/blog",
    ...caseStudies.map((p) => `/portfolio/${p.slug}`),
    ...blogPosts.map((p) => `/blog/${p.slug}`),
  ];

  return paths.flatMap((path) => {
    const languages = Object.fromEntries(
      Object.entries(languageAlternates(path)).map(([lang, url]) => [lang, `${siteConfig.url}${url}`]),
    );
    return routing.locales.map((locale) => ({
      url: `${siteConfig.url}/${locale}${path}`,
      alternates: { languages },
    }));
  });
}
