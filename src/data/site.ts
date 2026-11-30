export type Site = {
  name: string;
  handle: string;
  initials: string;
  role: string;
  location: string;
  availability: string;
  /** Isi dengan email Anda untuk menampilkan tombol email di bagian kontak. */
  email?: string;
  github: string;
  repo: string;
  /** URL produksi, dipakai untuk metadata, canonical, sitemap, dan robots. */
  url: string;
  tagline: string;
  heroDescription: string;
};

export const site: Site = {
  name: "NICE DREAM",
  handle: "azzambayanhaq",
  initials: "ND",
  role: "Vibe Coder",
  location: "Indonesia",
  availability: "Mencari Peluang",
  email: "",
  github: "https://github.com/azzambayanhaq",
  repo: "https://github.com/azzambayanhaq/website-pribadi",
  url: "https://nicedream.vercel.app",
  tagline:
    "Membangun produk web dan desktop yang rapi, cepat, dan enak dipakai.",
  heroDescription:
    "Saya membangun antarmuka web dengan bantuan AI dan dengan Tools TypeScript dan React, serta aplikasi desktop dengan Python. Fokus saya ada pada detail, performa, dan pengalaman yang bersih.",
};

export const navItems = [
  { id: "about", label: "Tentang" },
  { id: "projects", label: "Proyek" },
  { id: "skills", label: "Keahlian" },
  { id: "journey", label: "Perjalanan" },
  { id: "contact", label: "Kontak" },
] as const;
