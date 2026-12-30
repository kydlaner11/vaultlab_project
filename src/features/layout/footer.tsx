import { useTranslations } from "next-intl";
import { ArrowRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { ButtonLink } from "@/components/ui/button-link";
import { InstagramIcon } from "@/components/icons/instagram-icon";
import { TikTokIcon } from "@/components/icons/tiktok-icon";
import { siteConfig } from "@/config/site";
import { whatsappLink } from "@/lib/utils";

const linkClass = "rounded-sm text-sm text-on-dark-soft transition-colors hover:text-white";

export function Footer() {
  const t = useTranslations();
  const groups = [
    {
      title: t("footer.company"),
      links: [
        [t("nav.home"), "/"],
        [t("nav.portfolio"), "/portfolio"],
        [t("nav.blog"), "/blog"],
      ],
    },
    {
      title: t("footer.services"),
      links: [
        [t("nav.services"), "/#services"],
        [t("footer.process"), "/#process"],
        [t("nav.pricing"), "/pricing"],
        ["FAQ", "/#faq"],
      ],
    },
  ];

  return (
    <footer className="bg-brand-dark text-white">
      <div className="container-page pt-16 pb-24 sm:pt-20 sm:pb-12">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="text-2xl font-bold tracking-tight">{siteConfig.name.toLowerCase()}.</p>
            <h2 className="mt-5 max-w-md text-2xl leading-snug font-semibold text-balance sm:text-3xl">{t("footer.headline")}</h2>
            <ButtonLink href={whatsappLink(t("wa.general"))} variant="light" className="mt-8">
              {t("nav.cta")}
              <ArrowRight className="size-4" />
            </ButtonLink>
            <p className="mt-4">
              <a href={`mailto:${siteConfig.email}`} className={linkClass}>{siteConfig.email}</a>
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-6">
            {groups.map((group) => (
              <div key={group.title}>
                <h3 className="text-sm font-semibold">{group.title}</h3>
                <ul className="mt-4 space-y-3">
                  {group.links.map(([name, href]) => (
                    <li key={href}><Link href={href} className={linkClass}>{name}</Link></li>
                  ))}
                </ul>
              </div>
            ))}
            <div>
              <h3 className="text-sm font-semibold">{t("footer.follow")}</h3>
              <ul className="mt-4 space-y-3">
                <li>
                  <a href={siteConfig.social.instagram} target="_blank" rel="noopener noreferrer" className={`${linkClass} inline-flex items-center gap-2`}>
                    <InstagramIcon className="size-4" /> Instagram
                  </a>
                </li>
                <li>
                  <a href={siteConfig.social.tiktok} target="_blank" rel="noopener noreferrer" className={`${linkClass} inline-flex items-center gap-2`}>
                    <TikTokIcon className="size-4" /> TikTok
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <p className="mt-14 border-t border-white/10 pt-8 text-sm text-on-dark-soft">
          © {new Date().getFullYear()} {siteConfig.name}. {t("footer.rights")}
        </p>
      </div>
    </footer>
  );
}
