import type { Project } from "@/data/projects";
import { cn } from "@/lib/cn";
import { ProjectThumbnail } from "@/components/ProjectThumbnail";
import { useT } from "@/components/LanguageProvider";
import {
  IconArrowUpRight,
  IconCheck,
  IconGithub,
} from "@/components/icons";

type ProjectCardProps = {
  project: Project;
  className?: string;
};

export function ProjectCard({ project, className }: ProjectCardProps) {
  const t = useT();
  const {
    title,
    category,
    year,
    description,
    stack,
    highlights,
    liveUrl,
    repoUrl,
    featured,
  } = project;

  return (
    <article
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-2xl border border-line/80 bg-surface/30",
        "transition duration-300 ease-out hover:-translate-y-1 hover:border-accent/35 hover:bg-surface/60",
        "hover:shadow-[0_28px_70px_-40px_color-mix(in_oklab,var(--color-accent)_55%,transparent)]",
        "focus-within:-translate-y-1 focus-within:border-accent/35",
        featured && "lg:flex-row",
        className,
      )}
    >
      <div
        className={cn(
          "relative overflow-hidden border-b border-line/70",
          featured && "lg:w-[46%] lg:shrink-0 lg:border-b-0 lg:border-r",
        )}
      >
        <ProjectThumbnail project={project} />
      </div>

      <div
        className={cn(
          "flex flex-1 flex-col p-6 sm:p-7",
          featured && "lg:p-8",
        )}
      >
        <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.14em]">
          <span className="text-accent">{category}</span>
          <span className="h-px w-4 bg-line-strong" aria-hidden="true" />
          <span className="text-muted">{year}</span>
        </div>

        <h3 className="mt-3 text-xl font-semibold tracking-tight text-fg sm:text-2xl">
          {project.slug === "website-pribadi" ? t(title, "Portfolio Website") : title}
        </h3>

        <p className="mt-2.5 text-sm leading-relaxed text-muted">
          {project.slug === "netdqm" ? t(description, "An open-source computer lab management app for monitoring student screens, remote control, broadcasting lessons, file transfer, quizzes, and attendance—all on a local network without telemetry.") : project.slug === "website-pribadi" ? t(description, "The website you are viewing. Built with the App Router, a compact CSS variable-based design system, scroll reveal animations, and keyboard-friendly navigation.") : description}
        </p>

        {highlights?.length ? (
          <ul className="mt-5 space-y-2">
            {highlights.map((item) => (
              <li key={item} className="flex gap-2.5 text-[13px] text-muted">
                <IconCheck
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        ) : null}

        <ul className="mt-5 flex flex-wrap gap-1.5">
          {stack.map((tech) => (
            <li
              key={tech}
              className="rounded-md border border-line/70 bg-ink/50 px-2 py-1 font-mono text-[11px] text-muted"
            >
              {tech}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap items-center gap-2 pt-6">
          {liveUrl ? (
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-accent px-3.5 py-2 text-[13px] font-semibold text-ink transition-colors hover:bg-accent-soft"
            >
              {t("Cek websitenya", "Visit website")}
              <IconArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="sr-only"> (buka di tab baru)</span>
            </a>
          ) : null}

          {repoUrl ? (
            <a
              href={repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-line-strong bg-surface/60 px-3.5 py-2 text-[13px] font-medium text-fg transition-colors hover:border-accent/40 hover:text-accent"
            >
              <IconGithub className="h-3.5 w-3.5" aria-hidden="true" />
              GitHub
              <span className="sr-only"> (buka di tab baru)</span>
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}
