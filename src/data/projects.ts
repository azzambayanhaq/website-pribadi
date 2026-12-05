import { site } from "@/data/site";

export type ProjectAccent = "emerald" | "cyan" | "violet";

export type Project = {
  slug: string;
  title: string;
  titleEn?: string;
  monogram: string;
  category: string;
  categoryEn?: string;
  year: string;
  description: string;
  descriptionEn?: string;
  stack: string[];
  images?: { src: string; alt: string; altEn?: string }[];
  highlights?: string[];
  highlightsEn?: string[];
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
    categoryEn: "Desktop App · Open Source",
    year: "2026",
    description:
      "Aplikasi open source untuk mengelola lab komputer: memantau layar siswa, remote control, siaran materi, transfer file, kuis, dan absensi — semuanya berjalan di jaringan lokal tanpa telemetry.",
    descriptionEn:
      "An open-source computer lab management app: monitor student screens, remote control, broadcast lessons, transfer files, run quizzes, and take attendance—all on a local network without telemetry.",
    stack: ["Python", "PySide6", "asyncio", "Qt", "Windows", "Linux"],
    images: [
      {
        src: "/projects/netdqm/home-selected.png",
        alt: "Halaman utama website NetDQM berbahasa Inggris dalam mode gelap",
        altEn: "NetDQM product website home page in English and dark mode",
      },
    ],
    highlights: [
      "Autentikasi challenge-response dengan HMAC-SHA256",
      "Kunci jawaban kuis tetap berada di sisi server",
      "Tanpa telemetry dan tanpa koneksi ke pihak ketiga",
    ],
    highlightsEn: [
      "Challenge-response authentication with HMAC-SHA256",
      "Quiz answer keys stay on the server",
      "No telemetry and no third-party connections",
    ],
    liveUrl: "https://netdqm.vercel.app",
    repoUrl: "https://github.com/azzambayanhaq/netdqm-website",
    accent: "emerald",
    featured: true,
  },
  {
    slug: "website-pribadi",
    title: "Website Portofolio",
    titleEn: "Portfolio Website",
    monogram: "WP",
    category: "Web App",
    categoryEn: "Web App",
    year: "2026",
    description:
      "Situs yang sedang Anda lihat ini. Dibangun dengan App Router, sistem desain kecil berbasis variabel tema, animasi scroll reveal, dan navigasi yang ramah keyboard.",
    descriptionEn:
      "The website you are viewing. Built with the App Router, a compact CSS variable-based design system, scroll reveal animations, and keyboard-friendly navigation.",
    stack: ["Next.js 16", "TypeScript", "Tailwind CSS", "React 19"],
    images: [
      {
        src: "/projects/portfolio/home-dark.webp",
        alt: "Tampilan website portofolio Nice Dream dalam mode gelap",
        altEn: "Nice Dream portfolio website shown in dark mode",
      },
      {
        src: "/projects/portfolio/home-light.webp",
        alt: "Tampilan website portofolio Nice Dream dalam mode terang",
        altEn: "Nice Dream portfolio website shown in light mode",
      },
    ],
    liveUrl: site.url,
    repoUrl: "https://github.com/azzambayanhaq/website-pribadi",
    accent: "cyan",
    featured: true,
  },
];
