"use client";

import { useT } from "@/components/LanguageProvider";
import { content } from "@/data/content";

/** Tautan lompat ke konten utama; ikut berganti bahasa bersama konten lain. */
export function SkipLink() {
  const t = useT();

  return (
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-ink"
    >
      {t(...content.skipLink.label)}
    </a>
  );
}
