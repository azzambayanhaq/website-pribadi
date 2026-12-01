import { site } from "@/data/site";
import Link from "next/link";
import { gallery } from "@/data/gallery";
import { Reveal } from "@/components/Reveal";
import { PhotoGallery } from "@/components/PhotoGallery";
import { MatrixRain } from "@/components/MatrixRain";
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
      <MatrixRain />

      <div className="relative z-10 mx-auto grid max-w-6xl gap-16 px-5 pb-20 pt-28 sm:px-8 sm:pt-36 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-12 lg:pb-28 lg:pt-40">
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
              className="mt-6 text-balance text-4xl font-bold tracking-tight text-fg sm:text-5xl lg:text-[3.4rem] lg:leading-[1.05]"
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
              <Link
                href="/projects"
                className="group inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-ink shadow-[0_18px_45px_-22px_color-mix(in_oklab,var(--color-accent)_85%,transparent)] transition-colors hover:bg-accent-soft"
              >
                Lihat Proyek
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
                Hubungi Saya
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
  return (
    <div className="relative mx-auto w-full max-w-sm sm:max-w-md lg:mx-0 lg:max-w-none">
      {/* Glow turquoise yang sangat halus di belakang foto */}
      <div
        aria-hidden="true"
        className="absolute -inset-12 -z-10 rounded-[3rem] bg-[radial-gradient(ellipse_at_50%_42%,color-mix(in_oklab,var(--color-accent)_20%,transparent),transparent_64%)] blur-3xl"
      />

      {/* Bingkai: garis turquoise tipis + permukaan navy */}
      <div className="relative rounded-[1.75rem] border border-accent/30 bg-surface/30 p-1.5 shadow-[0_40px_90px_-50px_rgba(0,0,0,0.95)] ring-1 ring-accent/[0.08]">
        <div className="relative aspect-[4/5] overflow-hidden rounded-[1.4rem] bg-ink-soft">
          <PhotoGallery
            images={gallery}
            imageClassName="object-center saturate-[0.94] contrast-[1.02]"
            overlay={
              <>
                {/* Tint navy tipis agar latar foto menyatu dengan halaman */}
                <div aria-hidden="true" className="absolute inset-0 bg-ink/15" />

                {/* Vignette: meredupkan tepi tanpa mengubah wajah */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_40%,transparent_40%,color-mix(in_oklab,var(--color-ink)_65%,transparent)_100%)]"
                />

                {/* Tepi atas melebur */}
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-[26%] bg-gradient-to-b from-ink/55 via-ink/20 to-transparent"
                />

                {/* Bagian bawah melebur ke warna halaman */}
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-[34%] bg-gradient-to-t from-ink via-ink/70 to-transparent"
                />

                {/* Sentuhan aksen tipis di sisi cahaya */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-tr from-accent/[0.06] via-transparent to-cyan/[0.07] mix-blend-soft-light"
                />
              </>
            }
          />

          {/* Label kecil bergaya editor, di area kosong foto */}
          <span className="pointer-events-none absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-line/70 bg-ink/70 px-2.5 py-1 font-mono text-[10px] text-muted/90 backdrop-blur-sm">
            <span className="h-1 w-1 rounded-full bg-accent" aria-hidden="true" />
            {gallery.length > 1 ? "galeri foto" : "profile.jpg"}
          </span>

          {/* Aksen sudut, tipis dan tidak menutupi subjek */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-3 right-3 h-6 w-6 rounded-br-md border-b border-r border-accent/40"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-3 left-3 h-6 w-6 rounded-bl-md border-b border-l border-accent/25"
          />
        </div>
      </div>
    </div>
  );
}
