export type TimelineEntry = {
  period: string;
  title: string;
  description: string;
  tags?: string[];
  current?: boolean;
};

export const timeline: TimelineEntry[] = [
  {
    period: "19 November 2026",
    title: "NetDQM — aplikasi open source",
    description:
      "Merilis aplikasi manajemen lab komputer dengan Python dan PySide6: pemantauan layar, remote control, siaran materi, transfer file, kuis, dan absensi dalam satu konsol guru.",
    tags: ["Python", "PySide6", "asyncio", "ChatGPT", "OpenCode", "MIT License"],
  },
  {
    period: "19 November 2026",
    title: "NetDQM — situs produk",
    description:
      "Membangun situs produk NetDQM dengan HTML, CSS, dan JavaScript: dokumentasi fitur, panduan unduh, dan halaman rilis, lalu dideploy ke Vercel.",
    tags: ["HTML", "CSS", "JavaScript", "ChatGPT", "OpenCode", "Vercel"],
  },
  {
    period: "28 November 2026",
    title: "Website portofolio pribadi",
    description:
      "Membangun situs ini dengan Next.js 16, TypeScript, dan Tailwind CSS v4 — termasuk sistem desain kecil, animasi scroll reveal, dan navigasi yang ramah keyboard.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "ChatGPT", "OpenCode"],
  },
  {
    period: "Sekarang",
    title: "Terbuka untuk peluang baru",
    description:
      "Mencari proyek dan kolaborasi di bidang frontend web dan aplikasi desktop, baik freelance maupun open source.",
    current: true,
  },
];
