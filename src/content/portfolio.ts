import type { Localized } from "./types";

type Base = {
  slug: string;
  client: string;
  /** Screenshot halaman penuh di public/images/portfolio. Kosong = sampul teks. */
  image?: string;
  category: Localized;
  summary: Localized;
};

export type CaseStudy = Base & {
  kind: "client";
  liveUrl: string;
  services: Localized<string[]>;
  challenge: Localized;
  solution: Localized;
  delivered: Localized<string[]>;
};

/** Konsep = contoh desain, BUKAN pekerjaan klien. Jangan beri klaim hasil. */
export type Concept = Base & { kind: "concept" };

export type Project = CaseStudy | Concept;

export const projects: Project[] = [
  {
    kind: "client",
    slug: "billions-coffee",
    client: "Billions Coffee",
    image: "/images/portfolio/billions-coffee.webp",
    liveUrl: "https://billionscoffee.co.id/",
    category: { id: "Website Profil Kafe", en: "Café Website" },
    summary: {
      id: "Website profil untuk Billions Coffee, lengkap dengan menu yang bisa digeser dan dibuka dari meja lewat scan barcode.",
      en: "A café website for Billions Coffee with a swipeable menu that guests open at their table by scanning a barcode.",
    },
    services: {
      id: ["Website profil", "Menu swipe", "Scan barcode di meja"],
      en: ["Company website", "Swipe menu", "Table barcode scan"],
    },
    challenge: {
      id: "Kafe butuh satu tempat resmi untuk memperkenalkan brand dan cabangnya, sekaligus menu yang nyaman dibaca tamu di ponsel saat duduk di meja.",
      en: "The café needed one official home for its brand and branches, plus a menu guests could comfortably browse on their phones at the table.",
    },
    solution: {
      id: "Kami membangun website profil bernuansa gelap sesuai karakter brand. Tamu cukup scan barcode di meja untuk membuka menu, lalu menggeser halaman seperti membuka buku menu.",
      en: "We built a dark-toned website that matches the brand. Guests scan the barcode on their table to open the menu, then swipe through it like a printed menu book.",
    },
    delivered: {
      id: ["Menu swipe yang ramah ponsel", "Akses menu lewat barcode di meja", "Informasi cabang dan reservasi via WhatsApp", "Halaman sewa venue dan acara"],
      en: ["Mobile-friendly swipe menu", "Menu access via table barcode", "Branch info and WhatsApp reservations", "Venue and event rental page"],
    },
  },
  {
    kind: "client",
    slug: "aducktive",
    client: "Aducktive",
    image: "/images/portfolio/aducktive.webp",
    liveUrl: "https://arched-moccasin-echidna-74.hostingersite.com/",
    category: { id: "Website Campaign", en: "Campaign Website" },
    summary: {
      id: "Website campaign untuk brand camilan salted egg asal Malaysia, menggabungkan katalog produk dengan promosi event Duck Walk.",
      en: "A campaign website for a Malaysian salted egg snack brand, combining a product catalogue with its Duck Walk event.",
    },
    services: {
      id: ["Website campaign", "Katalog & keranjang", "Halaman event"],
      en: ["Campaign website", "Catalogue & cart", "Event page"],
    },
    challenge: {
      id: "Brand ingin memperkenalkan produk dan mengajak orang datang ke event kampus dalam satu halaman yang terasa seru dan sesuai karakternya.",
      en: "The brand wanted to showcase its snacks and invite people to a campus event from a single page that felt as playful as the brand.",
    },
    solution: {
      id: "Kami merancang satu halaman campaign berisi produk, cerita brand, panduan event dengan Duck Pass interaktif, dan checkout lewat WhatsApp.",
      en: "We designed a one-page campaign with products, the brand story, an event guide with an interactive Duck Pass, and checkout through WhatsApp.",
    },
    delivered: {
      id: ["Katalog produk dengan tombol tambah cepat", "Checkout via WhatsApp", "Halaman event dan Duck Pass interaktif", "FAQ pengiriman dan produk"],
      en: ["Product cards with quick add", "WhatsApp checkout", "Event section with interactive Duck Pass", "Shipping and product FAQ"],
    },
  },
  {
    kind: "concept",
    slug: "vault-kitchen",
    client: "Vault Kitchen",
    image: "/images/portfolio/vault-kitchen.webp",
    category: { id: "Restoran", en: "Restaurant" },
    summary: {
      id: "Konsep desain untuk restoran masakan Korea: menu, promo, dan informasi cabang.",
      en: "Design concept for a Korean restaurant: menu, promotions and branch information.",
    },
  },
    {
    kind: "concept",
    slug: "vault-holiday",
    client: "Vault Holiday",
    image: "/images/portfolio/vault-holiday.png",
    category: { id: "Restoran", en: "Restaurant" },
    summary: {
      id: "Konsep desain untuk restoran masakan Korea: menu, promo, dan informasi cabang.",
      en: "Design concept for a Korean restaurant: menu, promotions and branch information.",
    },
  },
  {
    kind: "concept",
    slug: "vault-gym",
    client: "Vault Gym",
    image: "/images/portfolio/vault-gym1.webp",
    category: { id: "Gym & Fitness", en: "Gym & Fitness" },
    summary: {
      id: "Konsep desain untuk pusat kebugaran: program, pelatih, dan paket membership.",
      en: "Design concept for a fitness club: programmes, coaches and membership plans.",
    },
  },
  {
    kind: "concept",
    slug: "vault-logistics",
    client: "Vault Logistics",
    image: "/images/portfolio/vault-logistics1.webp",
    category: { id: "Logistics", en: "Logistics" },
    summary: {
      id: "Konsep desain untuk perusahaan logistik: layanan, rute, dan form pengiriman.",
      en: "Design concept for a logistics company: services, routes, and a shipping form.",
    },
  },
  {
    kind: "concept",
    slug: "vault-bake",
    client: "Vault Bake",
    image: "/images/portfolio/vault-bake.webp",
    category: { id: "Bakery", en: "Bakery" },
    summary: {
      id: "Konsep desain untuk toko roti: produk, promo, dan informasi cabang.",
      en: "Design concept for a bakery: products, promotions and branch information.",
    },
  },
];

export const caseStudies = projects.filter((p): p is CaseStudy => p.kind === "client");
export const concepts = projects.filter((p): p is Concept => p.kind === "concept");
