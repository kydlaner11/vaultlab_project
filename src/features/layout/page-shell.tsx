import { useTranslations } from "next-intl";
import { MessageCircle } from "lucide-react";
import { whatsappLink } from "@/lib/utils";
import { Navbar } from "./navbar";
import { Footer } from "./footer";

export function PageShell({ children }: { children: React.ReactNode }) {
  const t = useTranslations();
  return (
    <>
      {/* <a href="#main" className="sr-only z-[60] rounded-md bg-white px-4 py-2 focus:not-sr-only focus:fixed focus:top-2 focus:left-2">
        {t("nav.skip")}
      </a> */}
      <Navbar />
      <main id="main" className="overflow-x-clip">{children}</main>
      <Footer />
      {/* CTA utama selalu terjangkau di ponsel */}
      <a
        href={whatsappLink(t("wa.general"))}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t("wa.float")}
        className="fixed right-4 bottom-4 z-40 flex size-14 items-center justify-center rounded-full bg-success text-white shadow-lg lg:hidden"
      >
        <MessageCircle className="size-6" />
      </a>
    </>
  );
}
