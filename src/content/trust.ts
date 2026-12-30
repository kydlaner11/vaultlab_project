import type { Localized } from "./types";

/**
 * HANYA isi dengan data asli. Selama kosong, bagiannya tidak ditampilkan.
 *
 * Contoh founder:
 * { name: "Nama Kamu", photo: "/images/founder.webp", role: { id: "Founder", en: "Founder" },
 *   message: { id: "...", en: "..." } }
 *
 * Contoh testimoni (minta izin klien dulu):
 * { quote: { id: "...", en: "..." }, name: "Nama", company: "Perusahaan" }
 */
export const founder: { name: string; photo: string; role: Localized; message: Localized } | null = null;

export const testimonials: { quote: Localized; name: string; company: string }[] = [];
