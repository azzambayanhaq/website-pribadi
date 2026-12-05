export type TimelineEntry = {
  period: string;
  title: string;
  titleEn: string;
  description: string;
  descriptionEn: string;
  tags?: string[];
  current?: boolean;
};

export const timeline: TimelineEntry[] = [
  {
    period: "19 November 2026",
    title: "NetDQM — aplikasi open source",
    titleEn: "NetDQM — open-source app",
    description:
      "Merilis aplikasi manajemen lab komputer dengan Python dan PySide6: pemantauan layar, remote control, siaran materi, transfer file, kuis, dan absensi dalam satu konsol guru.",
    descriptionEn:
      "Released a computer lab management app built with Python and PySide6, bringing screen monitoring, remote control, lesson broadcasting, file transfer, quizzes, and attendance into one teacher console.",
    tags: ["Python", "PySide6", "asyncio", "ChatGPT", "OpenCode", "MIT License"],
  },
  {
    period: "19 November 2026",
    title: "NetDQM — situs produk",
    titleEn: "NetDQM — product website",
    description:
      "Membangun situs produk NetDQM dengan HTML, CSS, dan JavaScript: dokumentasi fitur, panduan unduh, dan halaman rilis, lalu dideploy ke Vercel.",
    descriptionEn:
      "Built the NetDQM product website with HTML, CSS, and JavaScript, including feature docs, download guides, and release pages, then deployed it to Vercel.",
    tags: ["HTML", "CSS", "JavaScript", "ChatGPT", "OpenCode", "Vercel"],
  },
  {
    period: "28 November 2026",
    title: "Website portofolio pribadi",
    titleEn: "Personal portfolio website",
    description:
      "Membangun situs ini dengan Next.js 16, TypeScript, dan Tailwind CSS v4 — termasuk sistem desain kecil, animasi scroll reveal, dan navigasi yang ramah keyboard.",
    descriptionEn:
      "Built this site with Next.js 16, TypeScript, and Tailwind CSS v4, including a compact design system, scroll reveal animations, and keyboard-friendly navigation.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "ChatGPT", "OpenCode"],
  },
  {
    period: "Sekarang",
    title: "Terbuka untuk peluang baru",
    titleEn: "Open to new opportunities",
    description:
      "Mencari proyek dan kolaborasi di bidang frontend web dan aplikasi desktop, baik freelance maupun open source.",
    descriptionEn:
      "Looking for projects and collaborations in web frontend and desktop applications, whether freelance or open source.",
    current: true,
  },
];
