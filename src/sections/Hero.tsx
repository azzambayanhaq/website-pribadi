import { site } from "@/data/site";
import { Reveal } from "@/components/Reveal";
import {
  IconArrowRight,
  IconGithub,
  IconMail,
} from "@/components/icons";

export function Hero() {
  return (
    <section
      id="hero"
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute inset-0 bg-grid opacity-[0.35] [mask-image:radial-gradient(ellipse_at_top,black,transparent_72%)]" />
        <div className="absolute -top-48 left-1/2 h-[34rem] w-[34rem] -translate-x-1/2 rounded-full bg-accent/10 blur-[130px]" />
        <div className="absolute -left-40 top-44 h-80 w-80 rounded-full bg-cyan/10 blur-[120px]" />
      </div>

      <div className="mx-auto grid max-w-6xl gap-16 px-5 pb-20 pt-28 sm:px-8 sm:pt-36 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-12 lg:pb-28 lg:pt-40">
        <div>
          <Reveal>
            <p className="inline-flex items-center gap-2 rounded-full border border-accent/25 bg-accent/[0.07] px-3 py-1.5 text-xs font-medium text-accent-soft">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping-slow rounded-full bg-accent" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
              </span>
              {site.availability}
            </p>
          </Reveal>

          <Reveal delay={80}>
            <h1
              id="hero-title"
              className="mt-6 text-balance text-4xl font-semibold tracking-tight text-fg sm:text-5xl lg:text-[3.4rem] lg:leading-[1.05]"
            >
              {site.name}
              <span className="mt-2 block bg-gradient-to-r from-accent via-accent-soft to-cyan bg-clip-text text-transparent">
                {site.role}
              </span>
            </h1>
          </Reveal>

          <Reveal delay={160}>
            <p className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted sm:text-lg">
              {site.heroDescription}
            </p>
          </Reveal>

          <Reveal delay={240}>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-ink shadow-[0_18px_45px_-22px_rgba(47,240,181,0.85)] transition-colors hover:bg-accent-soft"
              >
                Lihat Proyek
                <IconArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-line-strong bg-surface/50 px-5 py-3 text-sm font-medium text-fg transition-colors hover:border-accent/40 hover:bg-surface"
              >
                <IconMail className="h-4 w-4 text-accent" aria-hidden="true" />
                Hubungi Saya
              </a>

              <a
                href={site.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl px-3 py-3 text-sm font-medium text-muted transition-colors hover:text-fg"
              >
                <IconGithub className="h-4 w-4" aria-hidden="true" />
                GitHub
                <span className="sr-only"> (buka di tab baru)</span>
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal delay={200} className="lg:justify-self-end">
          <ProfileCard />
        </Reveal>
      </div>
    </section>
  );
}

function ProfileCard() {
  return (
    <div className="relative w-full max-w-sm">
      <div
        aria-hidden="true"
        className="absolute -inset-6 rounded-[2.5rem] bg-gradient-to-br from-accent/20 via-cyan/10 to-transparent opacity-70 blur-2xl"
      />

      <div className="relative rounded-3xl border border-line/80 bg-surface/50 p-3 shadow-2xl backdrop-blur-xl">
        <div className="rounded-2xl border border-line/60 bg-ink-soft/80 p-6">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
            <span className="ml-auto font-mono text-[10px] text-muted/85">
              profile.ts
            </span>
          </div>

          <div className="mt-7 flex flex-col items-center text-center">
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute inset-0 rounded-full bg-accent/25 blur-xl"
              />
              <div className="relative grid h-24 w-24 place-items-center rounded-full border border-accent/30 bg-gradient-to-br from-accent/20 to-cyan/5">
                <span className="font-mono text-2xl font-semibold tracking-tight text-accent">
                  {site.initials}
                </span>
              </div>
            </div>
            <p className="mt-4 text-sm font-medium text-fg">{site.name}</p>
            <p className="font-mono text-[11px] text-muted">
              @{site.handle}
            </p>
          </div>

          <div className="mt-7 space-y-1.5 rounded-xl border border-line/60 bg-ink/70 p-4 font-mono text-[11px] leading-relaxed">
            <p>
              <span className="text-cyan">const</span>{" "}
              <span className="text-fg">dev</span>{" "}
              <span className="text-muted">=</span>{" "}
              <span className="text-muted">{"{"}</span>
            </p>
            <p className="pl-3">
              <span className="text-muted">role:</span>{" "}
              <span className="text-accent">&quot;{site.role}&quot;</span>,
            </p>
            <p className="pl-3">
              <span className="text-muted">stack:</span>{" "}
              <span className="text-accent">
                [&quot;TypeScript&quot;, &quot;Python&quot;]
              </span>
              ,
            </p>
            <p className="pl-3">
              <span className="text-muted">based:</span>{" "}
              <span className="text-accent">&quot;{site.location}&quot;</span>,
            </p>
            <p>
              <span className="text-muted">{"}"}</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
