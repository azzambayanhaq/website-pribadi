"use client";

import { timeline } from "@/data/experience";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { cn } from "@/lib/cn";
import { useT } from "@/components/LanguageProvider";

export function Experience() {
  const t = useT();
  return (
    <section
      id="journey"
      aria-labelledby="journey-title"
      className="relative scroll-mt-24 border-t border-line/50 py-24 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            id="journey-title"
            index="04"
            eyebrow={t("Perjalanan", "Journey")}
            title={t("Jejak proyek yang saya kerjakan.", "A timeline of my projects.")}
            description={t("Urutan singkat dari proyek pertama sampai yang terbaru, beserta teknologi yang terlibat di dalamnya.", "A brief timeline from my first project to the latest, including the technologies involved.")}
          />
        </Reveal>

        <ol className="mt-12">
          {timeline.map((entry, index) => (
            <li
              key={entry.title}
              className="sm:grid sm:grid-cols-[7rem_1fr] sm:gap-8"
            >
              <Reveal className="hidden sm:block">
                <p className="pt-1 font-mono text-xs uppercase tracking-[0.18em] text-muted">
                  {entry.period === "Sekarang" ? t("Sekarang", "Present") : entry.period}
                </p>
              </Reveal>

              <Reveal delay={60 + index * 40}>
                <div className="relative border-l border-line/80 pb-10 pl-6">
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute -left-[4.5px] top-1.5 h-2 w-2 rounded-full",
                      entry.current
                        ? "bg-accent ring-4 ring-accent/15"
                        : "bg-line-strong",
                    )}
                  />

                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted sm:hidden">
                    {entry.period === "Sekarang" ? t("Sekarang", "Present") : entry.period}
                  </p>

                  <h3 className="mt-1 text-lg font-semibold tracking-tight text-fg sm:mt-0">
                    {t(entry.title, ({ "NetDQM — aplikasi open source": "NetDQM — open-source app", "NetDQM — situs produk": "NetDQM — product website", "Website portofolio pribadi": "Personal portfolio website", "Terbuka untuk peluang baru": "Open to new opportunities" } as Record<string,string>)[entry.title] ?? entry.title)}
                  </h3>

                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
                    {t(entry.description, ({ "Merilis aplikasi manajemen lab komputer dengan Python dan PySide6: pemantauan layar, remote control, siaran materi, transfer file, kuis, dan absensi dalam satu konsol guru.": "Released a computer lab management app built with Python and PySide6, bringing screen monitoring, remote control, lesson broadcasting, file transfer, quizzes, and attendance into one teacher console.", "Membangun situs produk NetDQM dengan HTML, CSS, dan JavaScript: dokumentasi fitur, panduan unduh, dan halaman rilis, lalu dideploy ke Vercel.": "Built the NetDQM product website with HTML, CSS, and JavaScript, including feature docs, download guides, and release pages, then deployed it to Vercel.", "Membangun situs ini dengan Next.js 16, TypeScript, dan Tailwind CSS v4 — termasuk sistem desain kecil, animasi scroll reveal, dan navigasi yang ramah keyboard.": "Built this site with Next.js 16, TypeScript, and Tailwind CSS v4, including a compact design system, scroll reveal animations, and keyboard-friendly navigation." } as Record<string,string>)[entry.description] ?? entry.description)}
                  </p>

                  {entry.tags?.length ? (
                    <ul className="mt-4 flex flex-wrap gap-1.5">
                      {entry.tags.map((tag) => (
                        <li
                          key={tag}
                          className="rounded-md border border-line/70 bg-ink/50 px-2.5 py-1 font-mono text-[11px] text-muted"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
