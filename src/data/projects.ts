import { site } from "@/data/site";

export type ProjectAccent = "emerald" | "cyan" | "violet";

export type Project = {
  slug: string;
  title: string;
  monogram: string;
  category: string;
  year: string;
  summary: string;
  description: string;
  stack: string[];
  images?: { src: string; alt: string }[];
  highlights?: string[];
  liveUrl?: string;
  repoUrl?: string;
  accent: ProjectAccent;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    slug: "netdqm",
    title: "NetDQM",
    monogram: "NQ",
    category: "Desktop App · Open Source",
    year: "2026",
    summary: "Manajemen lab komputer dari satu konsol guru.",
    description:
      "Aplikasi open source untuk mengelola lab komputer: memantau layar siswa, remote control, siaran materi, transfer file, kuis, dan absensi — semuanya berjalan di jaringan lokal tanpa telemetry.",
    stack: ["Python", "PySide6", "asyncio", "Qt", "Windows", "Linux"],
    images: [
      {
        src: "/projects/netdqm/home.webp",
        alt: "Halaman beranda NetDQM dengan tampilan konsol lab komputer",
      },
      {
        src: "/projects/netdqm/features.webp",
        alt: "Halaman fitur NetDQM dengan kartu fitur aplikasi",
      },
      {
        src: "/projects/netdqm/downloads.webp",
        alt: "Halaman unduh NetDQM dengan pilihan aplikasi siswa, guru, dan server",
      },
    ],
    highlights: [
      "Autentikasi challenge-response dengan HMAC-SHA256",
      "Kunci jawaban kuis tetap berada di sisi server",
      "Tanpa telemetry dan tanpa koneksi ke pihak ketiga",
    ],
    liveUrl: "https://netdqm.vercel.app",
    repoUrl: "https://github.com/azzambayanhaq/netdqm-website",
    accent: "emerald",
    featured: true,
  },
  {
    slug: "website-pribadi",
    title: "Website Portofolio",
    monogram: "WP",
    category: "Web App",
    year: "2026",
    summary: "Portofolio pribadi dengan Next.js 16 dan Tailwind CSS v4.",
    description:
      "Situs yang sedang Anda lihat ini. Dibangun dengan App Router, sistem desain kecil berbasis variabel tema, animasi scroll reveal, dan navigasi yang ramah keyboard.",
    stack: ["Next.js 16", "TypeScript", "Tailwind CSS", "React 19"],
    images: [
      {
        src: "/projects/portfolio/home.webp",
        alt: "Tampilan beranda website portofolio Nice Dream",
      },
    ],
    liveUrl: site.url,
    repoUrl: "https://github.com/azzambayanhaq/website-pribadi",
    accent: "cyan",
    featured: true,
  },
];
