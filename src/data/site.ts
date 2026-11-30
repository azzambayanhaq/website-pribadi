export type Site = {
  name: string;
  handle: string;
  initials: string;
  role: string;
  location: string;
  availability: string;
  /** Isi dengan email Anda untuk menampilkan tombol email di bagian kontak. */
  email?: string;
  instagramHandle: string;
  instagramUrl: string;
  instagramQr: string;
  whatsappNumber: string;
  github: string;
  repo: string;
  /** URL produksi, dipakai untuk metadata, canonical, sitemap, dan robots. */
  url: string;
  tagline: string;
  heroDescription: string;
};

export const site: Site = {
  name: "Nice Dream",
  handle: "azzambayanhaq",
  initials: "ND",
  role: "Vibe Coder",
  location: "Indonesia",
  availability: "Mencari Peluang",
  email: "",
  instagramHandle: "azzam_bayanhaq",
  instagramUrl: "https://www.instagram.com/azzam_bayanhaq/",
  instagramQr: "/contact/instagram-qr.png",
  whatsappNumber: "0881012168012",
  github: "https://github.com/azzambayanhaq",
  repo: "https://github.com/azzambayanhaq/website-pribadi",
  url: "https://nicedream.vercel.app",
  tagline:
    "Membangun produk web dan aplikasi desktop yang rapi dan enak dipakai.",
  heroDescription:
    "Perkenalkan, nama saya Muhammad Azzam Bayaanul Haq. Saya baru memulai pada tahun 2026. Saat ini saya sedang belajar membangun aplikasi web dengan bantuan AI, TypeScript, dan React, serta aplikasi desktop dengan Python.",
};

export const navItems = [
  { id: "about", label: "Tentang" },
  { id: "projects", label: "Proyek" },
  { id: "skills", label: "Keahlian" },
  { id: "journey", label: "Perjalanan" },
  { id: "contact", label: "Kontak" },
] as const;
