import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  description,
  id,
  as: Tag = "h2",
  className,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  id?: string;
  as?: "h1" | "h2";
  className?: string;
}) {
  return (
    <div className={cn("max-w-2xl", className)}>
      {eyebrow && <p className="text-xs font-semibold tracking-wider text-brand uppercase">{eyebrow}</p>}
      <Tag id={id} className="type-h2 mt-3 text-balance text-foreground">
        {title}
      </Tag>
      {description && <p className="mt-4 text-base leading-relaxed text-body sm:text-lg">{description}</p>}
    </div>
  );
}
