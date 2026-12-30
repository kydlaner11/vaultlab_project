import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * Screenshot website di dalam bingkai browser.
 * `scroll` = halaman bergeser pelan dari atas ke bawah (CSS saja, berhenti saat hover
 * dan saat "reduce motion" aktif). Tanpa `image`, tampil sampul teks.
 */
export function BrowserShot({
  image,
  alt,
  name,
  scroll = false,
  priority = false,
  sizes,
  className,
}: {
  image?: string;
  alt: string;
  name: string;
  scroll?: boolean;
  priority?: boolean;
  sizes: string;
  className?: string;
}) {
  return (
    <div className={cn("overflow-hidden rounded-xl border border-border bg-white", className)}>
      <div aria-hidden="true" className="flex h-7 items-center gap-1.5 border-b border-border bg-surface-soft px-3">
        <span className="size-2 rounded-full bg-hairline" />
        <span className="size-2 rounded-full bg-hairline" />
        <span className="size-2 rounded-full bg-hairline" />
        <span className="ml-2 truncate text-[11px] text-body">{name}</span>
      </div>
      <div className="relative aspect-[16/10] overflow-hidden">
        {image ? (
          <Image
            src={image}
            alt={alt}
            fill
            priority={priority}
            sizes={sizes}
            className={cn("object-cover object-top", scroll && "animate-page-scroll hover:[animation-play-state:paused]")}
          />
        ) : (
          <div className="flex size-full items-center justify-center bg-linear-to-br from-brand to-brand-dark p-6">
            <span className="text-3xl font-bold tracking-tight text-white sm:text-4xl">{name}</span>
          </div>
        )}
      </div>
    </div>
  );
}
