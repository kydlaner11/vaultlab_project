import type { Localized } from "./types";

export type Market = "local" | "international";
export type Cell = string | Localized;

type Price = { main: string; sub?: string };

export type PricingPlan = {
  tier: "Starter" | "Growing" | "Scaling" | "Business" | "Professional" | "Custom";
  price: Record<Market, Price> | null; // null = On Discuss
  renewal: Record<Market, Price> | null;
  popular?: boolean;
};

const price = (idr: string, usd: string): Record<Market, Price> => ({
  local: { main: idr },
  international: { main: usd },
});

export const pricingPlans: PricingPlan[] = [
  { tier: "Starter", price: price("Rp1.500.000", "$189"), renewal: price("Rp600.000", "$79") },
  { tier: "Growing", price: price("Rp2.500.000", "$289"), renewal: price("Rp900.000", "$99") },
  { tier: "Scaling", price: price("Rp3.500.000", "$389"), renewal: price("Rp1.200.000", "$129") },
  { tier: "Business", popular: true, price: price("Rp5.000.000", "$549"), renewal: price("Rp1.500.000", "$169") },
  { tier: "Professional", price: price("Rp7.500.000", "$789"), renewal: price("Rp2.000.000", "$229") },
  { tier: "Custom", price: null, renewal: null },
];

const OD = "On Discuss";
const t = (id: string, en: string): Localized => ({ id, en });
const premium = "Premium";
const full = "Full custom";

/** Urutan values: Starter, Growing, Scaling, Business, Professional, Custom */
export const featureRows: { key: string; label: Localized; values: Cell[] }[] = [
  { key: "pages", label: t("Halaman", "Pages"), values: [t("1 (4 section)", "1 (4 sections)"), t("1 (8 section)", "1 (8 sections)"), "2–3", "4–5", "6–8", OD] },
  { key: "domain", label: t("Domain", "Domain"), values: [".com", ".com", ".com", ".com", ".com / .co.id", ".com / .co.id"] },
  { key: "design", label: t("Desain", "Design"), values: ["Template", "Template", "Semi-custom", premium, full, full] },
  { key: "copy", label: t("Copywriting", "Copywriting"), values: ["Basic", "Basic", "Basic", premium, premium, premium] },
  { key: "wa", label: t("WhatsApp", "WhatsApp"), values: ["1", "1", "2", "3", "5", OD] },
  { key: "social", label: t("Sosial Media", "Social media"), values: ["1", "1", "2", "3", "5", OD] },
  { key: "maps", label: t("Maps", "Maps"), values: ["–", "1", "2", "3", "5", OD] },
  { key: "catalog", label: t("Katalog", "Catalogue"), values: ["–", t("3 produk", "3 products"), t("10 produk", "10 products"), t("20 produk", "20 products"), t("50 produk", "50 products"), OD] },
  { key: "seo", label: t("SEO", "SEO"), values: ["–", "Basic", "+ Google Business", "+ Analytics & Pixel", t("+ riset keyword", "+ keyword research"), OD] },
  { key: "admin", label: t("Admin Panel", "Admin panel"), values: ["–", "–", "–", "–", "✓ + training", OD] },
  { key: "blog", label: t("Blog", "Blog"), values: ["–", "–", "–", "–", "✓", OD] },
  { key: "revision", label: t("Revisi", "Revisions"), values: ["1x", "2x", "3x", "4x", "5x", OD] },
  { key: "days", label: t("Pengerjaan (hari kerja)", "Delivery (working days)"), values: ["±3-5", "±5-7", "±8-10", "±10-12", "±12-18", OD] },
  { key: "updates", label: t("Update konten/bulan", "Content updates/month"), values: ["1x", "2x", "3x", "4x", "8x", OD] },
];