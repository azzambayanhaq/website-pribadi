"use client";

import { navItems, site } from "@/data/site";
import Image from "next/image";
import Link from "next/link";
import { IconGithub } from "@/components/icons";
import { useT } from "@/components/LanguageProvider";

export function Footer() {
  const year = 2026;
  const t = useT();
  const navLabel = (id: string, label: string) => id === "about" ? t("Tentang", "About") : id === "projects" ? t("Proyek", "Projects") : id === "skills" ? t("Keahlian", "Skills") : id === "journey" ? t("Perjalanan", "Journey") : id === "contact" ? t("Kontak", "Contact") : label;

  return (
    <footer className="border-t border-line/70 bg-ink-soft/60">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
        <div className="flex flex-col gap-10 sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-sm">
            <Link href="/" className="flex items-center gap-3">
              <Image
                src="/favicon.ico"
                alt=""
                width={36}
                height={36}
                unoptimized
                className="h-9 w-9 rounded-lg object-cover transition-transform hover:scale-105"
              />
              <span className="text-sm font-medium text-fg">{site.name}</span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              {t(site.tagline, "Building polished, easy-to-use web products and desktop applications.")}
            </p>
          </div>

          <nav aria-label="Navigasi footer">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted/85">
              {t("Navigasi", "Navigation")}
            </p>
            <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm">
              {navItems.map((item) => (
                <li key={item.id}>
                  <Link
                    href={`/${item.id}`}
                    className="text-muted transition-colors hover:text-accent"
                  >
                    {navLabel(item.id, item.label)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Profil GitHub"
              className="grid h-10 w-10 place-items-center rounded-lg border border-line/80 text-muted transition-colors hover:border-accent/40 hover:text-accent"
            >
              <IconGithub className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-line/60 pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {year} {site.name}. {t("Hak cipta dilindungi.", "All rights reserved.")}
          </p>
          <p className="font-mono">
            {t("Dibangun dengan Next.js, TypeScript & Tailwind CSS", "Built with Next.js, TypeScript & Tailwind CSS")}
          </p>
        </div>
      </div>
    </footer>
  );
}
