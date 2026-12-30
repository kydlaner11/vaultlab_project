import type { Localized } from "./types";

export type PricingPlan = {
  tier: "Growing" | "Business" | "Professional" | "Enterprise";
  /** Harga USD adalah usulan awal — sesuaikan dengan strategi harga internasional. */
  price: Localized;
  renewal: Localized;
  highlights: Localized<string[]>;
  features: Localized<string[]>;
  popular?: boolean;
};

export const pricingPlans: PricingPlan[] = [
  {
    tier: "Growing",
    price: { id: "Rp 2,5jt", en: "$149" },
    renewal: { id: "Perpanjangan Rp 900.000/tahun", en: "Renewal $49/year" },
    highlights: {
      id: ["1 halaman website", "Gratis domain", "Aktif 1 tahun", "Desain landing page basic", "Copywriting basic"],
      en: ["1-page website", "Free domain", "Active for 1 year", "Basic landing page design", "Basic copywriting"],
    },
    features: {
      id: ["Tombol WhatsApp", "Integrasi Google Maps", "Integrasi media sosial", "Pengerjaan 7 hari kerja", "Revisi 3x", "SEO basic", "Gratis maintenance & support", "Loading cepat"],
      en: ["WhatsApp button", "Google Maps integration", "Social media integration", "Delivered in 7 working days", "3 revision rounds", "Basic SEO", "Free maintenance & support", "Fast loading"],
    },
  },
  {
    tier: "Business",
    popular: true,
    price: { id: "Rp 5jt", en: "$299" },
    renewal: { id: "Perpanjangan Rp 1.500.000/tahun", en: "Renewal $89/year" },
    highlights: {
      id: ["2–3 halaman website", "Gratis domain", "Aktif 1 tahun", "Desain landing page premium", "Copywriting premium"],
      en: ["2–3 page website", "Free domain", "Active for 1 year", "Premium design", "Premium copywriting"],
    },
    features: {
      id: ["Katalog produk", "Optimasi SEO", "Integrasi Google Analytics", "Pengerjaan 10 hari kerja", "Revisi 5x", "VIP maintenance & support"],
      en: ["Product catalogue", "SEO optimisation", "Google Analytics integration", "Delivered in 10 working days", "5 revision rounds", "VIP maintenance & support"],
    },
  },
  {
    tier: "Professional",
    price: { id: "Rp 7,5jt", en: "$449" },
    renewal: { id: "Perpanjangan Rp 2.000.000/tahun", en: "Renewal $119/year" },
    highlights: {
      id: ["4–6 halaman website", "Gratis domain .com", "Aktif 1 tahun", "Desain pro", "Copywriting pro"],
      en: ["4–6 page website", "Free .com domain", "Active for 1 year", "Pro design", "Pro copywriting"],
    },
    features: {
      id: ["Desain custom", "Fitur custom", "Optimasi SEO lanjutan", "Pengerjaan 15 hari kerja", "VVIP maintenance & support"],
      en: ["Custom design", "Custom features", "Advanced SEO", "Delivered in 15 working days", "VVIP maintenance & support"],
    },
  },
  {
    tier: "Enterprise",
    price: { id: "Custom", en: "Get a quote" },
    renewal: { id: "Menyesuaikan kebutuhan", en: "Scoped to your project" },
    highlights: {
      id: ["Jumlah halaman custom", "Gratis domain .com", "Aktif 1 tahun", "Desain UI/UX custom", "Prioritas support"],
      en: ["Custom page count", "Free .com domain", "Active for 1 year", "Custom UI/UX design", "Priority support"],
    },
    features: {
      id: ["Fitur & alur kerja custom", "Integrasi sistem pihak ketiga", "Dashboard admin custom", "Pengerjaan 25 hari kerja"],
      en: ["Custom features & workflows", "Third-party integrations", "Custom admin dashboard", "Delivered in 25 working days"],
    },
  },
];
