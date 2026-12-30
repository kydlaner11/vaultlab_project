import { use } from "react";
import Image from "next/image";
import { notFound } from "next/navigation";
import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { ArrowLeft } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { PageShell } from "@/features/layout/page-shell";
import { CtaBand } from "@/features/layout/cta-band";
import { PostCard } from "@/features/blog/post-card";
import { blogPosts } from "@/content/blog";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/seo";
import { formatDate, whatsappLink } from "@/lib/utils";

export const dynamicParams = false;

export function generateStaticParams() {
  return blogPosts.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/[locale]/blog/[slug]">) {
  const { locale, slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return {};
  const copy = post[locale as Locale];
  return pageMetadata({ locale: locale as Locale, path: `/blog/${slug}`, title: `${copy.title} | Vaultlab`, description: copy.excerpt });
}

export default function PostPage({ params }: PageProps<"/[locale]/blog/[slug]">) {
  const { locale: rawLocale, slug } = use(params);
  const locale = rawLocale as Locale;
  setRequestLocale(locale);
  const t = useTranslations();
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) notFound();
  const copy = post[locale];

  return (
    <PageShell>
      <article className="pt-28 pb-20">
        <div className="container-page max-w-3xl">
          <Link href="/blog" className="inline-flex items-center gap-2 text-sm font-medium text-body hover:text-brand">
            <ArrowLeft className="size-4" /> {t("blog.back")}
          </Link>
          <p className="mt-8 text-sm text-body">{copy.category} · {formatDate(post.date, locale)} · {post.minutes} min</p>
          <h1 className="type-h1 mt-3 text-balance text-foreground">{copy.title}</h1>
          <p className="mt-4 text-lg text-body">{copy.excerpt}</p>
          <div className="relative mt-10 aspect-video overflow-hidden rounded-2xl">
            <Image src={post.image} alt="" fill priority sizes="(min-width: 768px) 768px, 100vw" className="object-cover" />
          </div>
          {copy.sections.map((section) => (
            <section key={section.heading} className="mt-10">
              <h2 className="type-h3 text-foreground">{section.heading}</h2>
              <p className="mt-3 leading-relaxed text-body">{section.body}</p>
            </section>
          ))}
        </div>
      </article>
      <section className="section-y bg-surface-soft">
        <div className="container-page">
          <h2 className="type-h3 text-foreground">{t("blog.more")}</h2>
          <ul className="mt-8 grid gap-8 sm:grid-cols-3">
            {blogPosts.filter((p) => p.slug !== slug).slice(0, 3).map((p) => (
              <li key={p.slug}><PostCard post={p} /></li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand title={t("blog.ctaTitle")} description={t("blog.ctaDescription")} button={t("nav.cta")} href={whatsappLink(t("wa.general"))} />
    </PageShell>
  );
}
