import { use } from "react";
import { useTranslations } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { SectionHeading } from "@/components/ui/section-heading";
import { PageShell } from "@/features/layout/page-shell";
import { PostCard } from "@/features/blog/post-card";
import { blogPosts } from "@/content/blog";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[locale]/blog">) {
  const { locale } = await params;
  const t = await getTranslations({ locale: locale as Locale, namespace: "meta" });
  return pageMetadata({ locale: locale as Locale, path: "/blog", title: `${t("blogTitle")} | Vaultlab`, description: t("blogDescription") });
}

export default function BlogPage({ params }: PageProps<"/[locale]/blog">) {
  setRequestLocale(use(params).locale as Locale);
  const t = useTranslations("blog");

  return (
    <PageShell>
      <section className="pt-32 pb-20">
        <div className="container-page">
          <SectionHeading as="h1" eyebrow={t("eyebrow")} title={t("title")} description={t("description")} />
          <ul className="mt-12 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {blogPosts.map((post) => (
              <li key={post.slug}><PostCard post={post} headingLevel="h2" /></li>
            ))}
          </ul>
        </div>
      </section>
    </PageShell>
  );
}
