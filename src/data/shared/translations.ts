/**
 * Shared site preference types and English-to-Indonesian UI translation dictionary.
 */

/**
 * Supported interface locales for the portfolio site.
 */
export type SiteLocale = "en" | "id";

/**
 * Supported visual color themes for the portfolio site.
 */
export type SiteTheme = "light" | "dark";

/**
 * Lookup dictionary mapping normalized lowercase English UI labels
 * to natural, professional Indonesian equivalents.
 */
export const INDONESIAN_UI_TRANSLATIONS: Readonly<Record<string, string>> = {
  // Navigation & channels
  projects: "Proyek",
  "study case": "Studi Kasus",
  blog: "Artikel",
  about: "Tentang",
  experience: "Pengalaman",
  pricing: "Harga",
  contact: "Kontak",
  work: "Karya",
  resume: "CV",

  // Works toolbar
  "search works...": "Cari karya...",
  "clear search": "Hapus pencarian",
  "all categories": "Semua Kategori",

  // Pricing page
  "startup & enterprise": "Startup & Korporat",
  "umkm / growing": "UMKM / Berkembang",
  "most chosen": "Paling Dipilih",
  from: "Mulai",
  "start brief": "Mulai Brief",
  "add-on services": "Layanan Tambahan",
  "1-on-1 session": "Sesi 1-on-1",
  "book 1-on-1": "Pesan 1-on-1",
  "how we work": "Cara Kerja",
  "frequently asked": "Pertanyaan Umum",
  "start a conversation": "Mulai Diskusi",
  "selected clients & brands": "Klien & Brand Terpilih",

  // Contact page
  "direct channels": "Kontak Langsung",
  "project / inquiry request": "Kirim Brief / Pertanyaan",
  name: "Nama",
  "topic / scope": "Topik / Lingkup",
  "project brief / message": "Brief Proyek / Pesan",
  "send request →": "Kirim Pesan →",

  // About / Experience / Detail pages
  "skills & tools": "Keahlian & Alat",
  "education & languages": "Pendidikan & Bahasa",
  "certifications & mentorship": "Sertifikasi & Mentoring",
  "view pricing": "Lihat Harga",
  "start a brief": "Kirim Brief",
  "get in touch": "Hubungi Saya",
  "next project": "Proyek Berikutnya",
  "next study case": "Studi Kasus Berikutnya",
  "discuss process": "Diskusikan Proses",
  "continue reading": "Lanjut Membaca",
  "in this briefing": "Daftar Isi",
  "in this study": "Daftar Bagian",
  "on improving": "Sedang Disempurnakan",
  "business & user problem": "Masalah Bisnis & Pengguna",
  "validated research insights": "Temuan Riset Tervalidasi",
  "ux, business & technical decisions": "Keputusan UX, Bisnis & Teknis",
  "business impact": "Dampak Bisnis",
  "executive summary · key takeaways": "Ringkasan Utama",
  "live product ↗": "Lihat Produk ↗",
  "source code ↗": "Kode Sumber ↗",
  "open figjam board ↗": "Buka FigJam ↗",
  "discuss advisory / inquiry": "Diskusi Konsultasi",
};
