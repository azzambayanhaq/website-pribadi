"use client";

import { projects } from "@/data/projects";
import { ProjectCard } from "@/components/ProjectCard";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { useT } from "@/components/LanguageProvider";

export function Projects() {
  const t = useT();
  const featured = projects.filter((project) => project.featured);

  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="relative scroll-mt-24 border-t border-line/50 py-24 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            id="projects-title"
            index="02"
            eyebrow={t("Proyek Pilihan", "Selected Projects")}
            title={t("Beberapa hal yang sudah saya bangun.", "A few things I have built.")}
            description={t("Dari aplikasi desktop open source sampai situs web. Setiap proyek punya tautan ke demo atau kode sumbernya.", "From an open-source desktop app to websites. Each project links to its live site or source code.")}
          />
        </Reveal>

        <div className="mt-12 space-y-6">
          {featured.map((project, index) => (
            <Reveal key={project.slug} delay={index * 80}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
