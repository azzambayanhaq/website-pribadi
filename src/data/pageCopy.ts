import { site } from "@/data/site";

export type PageCopy = {
  /** Judul tanpa nama situs; template menambahkan "| Nice Dream". */
  title: string;
  titleEn: string;
  description: string;
  descriptionEn: string;
};

/**
 * Satu sumber untuk judul dan deskripsi tiap rute. Dipakai oleh metadata
 * server (SEO) dan oleh LanguageProvider (document.title saat toggle bahasa).
 */
export const pageCopy: Record<string, PageCopy> = {
  "/": {
    title: site.role,
    titleEn: site.role,
    description: site.heroDescription,
    descriptionEn:
      "I’m Azzam. I’m learning software development by building real projects—from web applications with React, TypeScript, and AI assistance to desktop applications with Python.",
  },
  "/about": {
    title: "Tentang Saya",
    titleEn: "About Me",
    description: "Kenali latar belakang, fokus, dan cara kerja Nice Dream.",
    descriptionEn:
      "Get to know Nice Dream’s background, focus, and way of working.",
  },
  "/projects": {
    title: "Proyek",
    titleEn: "Projects",
    description: "Proyek aplikasi desktop dan web yang dibangun Nice Dream.",
    descriptionEn:
      "Desktop and web application projects built by Nice Dream.",
  },
  "/skills": {
    title: "Keahlian",
    titleEn: "Skills",
    description: "Teknologi dan alat yang digunakan Nice Dream.",
    descriptionEn: "Technologies and tools used by Nice Dream.",
  },
  "/journey": {
    title: "Perjalanan",
    titleEn: "Journey",
    description: "Perjalanan belajar dan proyek Nice Dream.",
    descriptionEn: "Nice Dream’s learning journey and projects.",
  },
  "/contact": {
    title: "Kontak",
    titleEn: "Contact",
    description: "Hubungi Nice Dream untuk proyek dan kolaborasi.",
    descriptionEn: "Contact Nice Dream for projects and collaboration.",
  },
};

export function pageTitle(pathname: string, language: "id" | "en") {
  if (pathname === "/") return `${site.name} — ${site.role}`;

  const copy = pageCopy[pathname] ?? pageCopy["/"];
  return `${language === "id" ? copy.title : copy.titleEn} | ${site.name}`;
}
