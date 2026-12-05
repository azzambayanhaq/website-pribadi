"use client";

import { skillGroups } from "@/data/skills";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import {
  IconCode,
  IconMonitor,
  IconServer,
  IconWrench,
} from "@/components/icons";
import { useT } from "@/components/LanguageProvider";

const iconMap = {
  layout: IconCode,
  server: IconServer,
  monitor: IconMonitor,
  tools: IconWrench,
};

export function Skills() {
  const t = useT();
  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      className="relative scroll-mt-24 border-t border-line/50 py-24 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute right-0 top-1/3 h-72 w-72 rounded-full bg-accent/[0.06] blur-[120px]" />
      </div>

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            id="skills-title"
            index="03"
            eyebrow={t("Keahlian", "Skills")}
            title={t("Perangkat yang saya pakai sehari-hari.", "Tools I use every day.")}
            description={t("Bukan daftar panjang tanpa arah, tetapi alat yang benar-benar saya gunakan untuk membangun dan merilis produk.", "Not a long list without direction, but the tools I actually use to build and ship products.")}
          />
        </Reveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          {skillGroups.map((group, index) => {
            const Icon = iconMap[group.icon];

            return (
              <Reveal key={group.title} delay={index * 80}>
                <div className="group h-full rounded-2xl border border-line/80 bg-surface/30 p-6 transition duration-300 hover:-translate-y-0.5 hover:border-accent/30 hover:bg-surface/60">
                  <div className="flex items-start gap-4">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-line/80 bg-ink/60 text-accent transition-colors group-hover:border-accent/40">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-base font-semibold tracking-tight text-fg">
                        {t(group.title, ({ "Frontend": "Frontend", "Backend & Scripting": "Backend & Scripting", "Desktop": "Desktop", "AI & Tooling": "AI & Tooling" } as Record<string, string>)[group.title] ?? group.title)}
                      </h3>
                      <p className="mt-1 text-[13px] text-muted">
                        {t(group.caption, ({ "Antarmuka yang rapi dan responsif": "Clean, responsive interfaces", "Logika server dan otomasi": "Server logic and automation", "Aplikasi native lintas platform": "Cross-platform native apps", "Alat kerja, AI, dan kolaborasi": "Workflow, AI, and collaboration" } as Record<string, string>)[group.caption] ?? group.caption)}
                      </p>
                    </div>
                  </div>

                  <ul className="mt-5 flex flex-wrap gap-1.5">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-md border border-line/70 bg-ink/50 px-2.5 py-1 font-mono text-[11px] text-muted transition-colors group-hover:border-line-strong group-hover:text-fg"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
