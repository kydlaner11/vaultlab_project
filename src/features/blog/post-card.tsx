import Image from "next/image";
import { useLocale } from "next-intl";
import { Link } from "@/i18n/navigation";
import type { BlogPost } from "@/content/blog";
import type { Locale } from "@/i18n/routing";
import { formatDate } from "@/lib/utils";

export function PostCard({ post, headingLevel: Heading = "h3" }: { post: BlogPost; headingLevel?: "h2" | "h3" }) {
  const locale = useLocale() as Locale;
  const copy = post[locale];

  return (
    <Link href={`/blog/${post.slug}`} className="group block rounded-2xl">
      <div className="relative aspect-[3/2] overflow-hidden rounded-2xl bg-surface-strong">
        <Image src={post.image} alt="" fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
      </div>
      <p className="mt-4 text-xs text-body">{copy.category} · {formatDate(post.date, locale)} · {post.minutes} min</p>
      <Heading className="mt-2 text-lg font-semibold text-foreground group-hover:text-brand">{copy.title}</Heading>
      <p className="mt-2 text-sm text-body">{copy.excerpt}</p>
    </Link>
  );
}
