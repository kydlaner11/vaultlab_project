import { ImageResponse } from "next/og";
import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale: locale as Locale, namespace: "meta" });
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, background: "#0a3673", color: "#fff" }}>
        <div style={{ display: "flex", fontSize: 34, color: "#8db8f0", fontWeight: 600 }}>vaultlab.</div>
        <div style={{ display: "flex", marginTop: 32, fontSize: 60, fontWeight: 600, maxWidth: 960, lineHeight: 1.15 }}>
          {t("title").split(" | ")[0]}
        </div>
      </div>
    ),
    size,
  );
}
