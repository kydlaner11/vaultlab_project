export const siteConfig = {
  name: "Vaultlab",
  url: "https://www.vaultlabproject.com",
  email: "vaultlabproject@gmail.com",
  whatsapp: "6281805755331",
  social: {
    instagram: "https://www.instagram.com/vaultlabproject",
    tiktok: "https://www.tiktok.com/@vaultlabproject",
  },
} as const;

/** Ubah `active` ke true dan set `endDate` baru untuk menyalakan promo. Teksnya ada di messages/*.json. */
export const promoConfig = {
  active: false,
  discountPercent: 30,
  endDate: "2026-09-15T23:59:59+07:00",
};
