"use client";

import { site } from "@/data/site";
import Link from "next/link";
import Image from "next/image";
import { gallery } from "@/data/gallery";
import { Reveal } from "@/components/Reveal";
import { useEffect, useState } from "react";
import {
  IconArrowRight,
  IconGithub,
  IconMail,
} from "@/components/icons";
import { useT } from "@/components/LanguageProvider";

const rotatingSkills = [
  "a Vibe Coder",
  "learning React",
  "learning TypeScript",
  "learning Python",
  "building with AI",
];

export function Hero() {
  const t = useT();
  const [typedSkill, setTypedSkill] = useState(rotatingSkills[0]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let skillIndex = 0;
    let characterIndex = rotatingSkills[0].length;
    let deleting = true;
    let timeout: ReturnType<typeof setTimeout>;

    const tick = () => {
      const skill = rotatingSkills[skillIndex];

      if (deleting) {
        characterIndex -= 1;
        setTypedSkill(skill.slice(0, characterIndex));
        if (characterIndex === 0) {
          deleting = false;
          skillIndex = (skillIndex + 1) % rotatingSkills.length;
          timeout = setTimeout(tick, 350);
        } else {
          timeout = setTimeout(tick, 45);
        }
        return;
      }

      const nextSkill = rotatingSkills[skillIndex];
      characterIndex += 1;
      setTypedSkill(nextSkill.slice(0, characterIndex));
      if (characterIndex === nextSkill.length) {
        deleting = true;
        timeout = setTimeout(tick, 1500);
      } else {
        timeout = setTimeout(tick, 85);
      }
    };

    timeout = setTimeout(tick, 1800);
    return () => clearTimeout(timeout);
  }, []);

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
      <div className="relative z-10 mx-auto grid max-w-6xl gap-16 px-5 pb-20 pt-28 sm:px-8 sm:pt-36 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-12 lg:pb-28 lg:pt-40">
        <div>
          <Reveal>
            <p className="inline-flex items-center gap-2 rounded-full border border-accent/25 bg-accent/[0.07] px-3 py-1.5 text-xs font-medium text-accent-soft">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping-slow rounded-full bg-accent" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
              </span>
              {t(site.availability, "Open to opportunities")}
            </p>
          </Reveal>

          <Reveal delay={80}>
            <h1
              id="hero-title"
              className="mt-6 text-balance text-3xl font-bold tracking-tight text-fg sm:text-5xl lg:text-[3.4rem] lg:leading-[1.05]"
            >
              Hi, I&apos;m Azzam
              <span className="mt-2 block min-h-[1.15em] text-[0.82em] bg-gradient-to-r from-accent via-accent-soft to-cyan bg-clip-text text-transparent">
                <span className="text-fg">I&apos;m </span>
                <span aria-hidden="true">{typedSkill}</span>
                <span className="ml-1 inline-block h-[0.82em] w-[2px] translate-y-[0.08em] motion-safe:animate-pulse bg-accent" aria-hidden="true" />
              </span>
            </h1>
            <span className="sr-only">I&apos;m a Vibe Coder, learning React, TypeScript, and Python, and building with AI.</span>
          </Reveal>

          <Reveal delay={160}>
            <p className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted sm:text-lg">
              {t(site.heroDescription, "Hi, I’m Muhammad Azzam Bayaanul Haq. I started my journey in 2026 and am learning to build web applications with AI, TypeScript, and React, as well as desktop applications with Python.")}
            </p>
          </Reveal>

          <Reveal delay={240}>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Link
                href="/projects"
                className="group inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-ink shadow-[0_18px_45px_-22px_color-mix(in_oklab,var(--color-accent)_85%,transparent)] transition-colors hover:bg-accent-soft"
              >
                {t("Lihat Proyek", "View Projects")}
                <IconArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl border border-line-strong bg-surface/50 px-5 py-3 text-sm font-medium text-fg transition-colors hover:border-accent/40 hover:bg-surface"
              >
                <IconMail className="h-4 w-4 text-accent" aria-hidden="true" />
                {t("Hubungi Saya", "Contact Me")}
              </Link>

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

        <Reveal delay={200}>
          <PortraitCard />
        </Reveal>
      </div>
    </section>
  );
}

function PortraitCard() {
  const portrait = gallery[0];

  if (!portrait) return null;

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[22rem] sm:max-w-[27rem] lg:max-w-[31rem]">
      <div
        aria-hidden="true"
        className="absolute inset-[8%] -z-10 rounded-full bg-accent/30 blur-[70px]"
      />
      <div className="absolute inset-[3%] rounded-full border border-accent/70 shadow-[0_0_26px_color-mix(in_oklab,var(--color-accent)_44%,transparent),inset_0_0_24px_color-mix(in_oklab,var(--color-accent)_14%,transparent)]" />
      <div className="absolute inset-[6%] overflow-hidden rounded-full border-[5px] border-ink bg-ink-soft shadow-[0_28px_90px_-28px_rgba(0,0,0,0.8)]">
        <Image
          src={portrait.src}
          alt={portrait.alt}
          fill
          priority
          sizes="(min-width: 1024px) 470px, (min-width: 640px) 432px, 84vw"
          className="object-cover object-center"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-accent/10" aria-hidden="true" />
      </div>
    </div>
  );
}
