import { projects } from "@/data/projects";
import { site } from "@/data/site";
import { ProjectCard } from "@/components/ProjectCard";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { IconArrowUpRight, IconGithub } from "@/components/icons";

export function Projects() {
  const featured = projects.filter((project) => project.featured);
  const others = projects.filter((project) => !project.featured);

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
            eyebrow="Proyek Pilihan"
            title="Beberapa hal yang sudah saya bangun."
            description="Dari aplikasi desktop open source sampai situs web. Setiap proyek punya tautan ke demo atau kode sumbernya."
          />
        </Reveal>

        <div className="mt-12 space-y-6">
          {featured.map((project, index) => (
            <Reveal key={project.slug} delay={index * 80}>
              <ProjectCard project={project} />
            </Reveal>
          ))}

          <div className="grid gap-6 sm:grid-cols-2">
            {others.map((project, index) => (
              <Reveal key={project.slug} delay={index * 80}>
                <ProjectCard project={project} className="h-full" />
              </Reveal>
            ))}

            <Reveal delay={others.length * 80}>
              <a
                href={site.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col justify-between rounded-2xl border border-dashed border-line-strong/80 bg-surface/20 p-6 transition duration-300 hover:-translate-y-1 hover:border-accent/40 hover:bg-surface/50"
              >
                <div>
                  <span className="grid h-10 w-10 place-items-center rounded-xl border border-line/80 bg-ink/60 text-muted transition-colors group-hover:text-accent">
                    <IconGithub className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-lg font-semibold tracking-tight text-fg">
                    Repositori lainnya
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    Lihat seluruh proyek dan eksperimen saya di GitHub.
                  </p>
                </div>

                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-accent">
                  Buka GitHub
                  <IconArrowUpRight
                    className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                  <span className="sr-only"> (buka di tab baru)</span>
                </span>
              </a>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
