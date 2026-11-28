import { site } from "@/data/site";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { IconArrowUpRight } from "@/components/icons";

const facts = [
  { label: "Fokus", value: "Web & Desktop App" },
  { label: "Stack utama", value: "TypeScript · Python" },
  { label: "Basis", value: site.location },
  { label: "Status", value: "Terbuka untuk kolaborasi" },
];

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="relative scroll-mt-24 border-t border-line/50 py-24 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <Reveal>
              <SectionHeading
                id="about-title"
                index="01"
                eyebrow="Tentang Saya"
                title="Membangun dengan teliti, dari struktur sampai detail terkecil."
              />
            </Reveal>

            <div className="mt-8 space-y-5 text-pretty leading-relaxed text-muted">
              <Reveal delay={80}>
                <p>
                  Saya seorang pengembang perangkat lunak yang menikmati proses
                  mengubah masalah nyata menjadi produk yang sederhana dan enak
                  dipakai.
                </p>
              </Reveal>

              <Reveal delay={140}>
                <p>
                  Saat ini saya banyak bekerja dengan TypeScript dan React untuk
                  antarmuka web, serta Python dan PySide6 untuk aplikasi
                  desktop. Bagi saya, detail kecil &mdash; jarak, tipografi, dan
                  kecepatan &mdash; yang membuat sebuah produk terasa
                  profesional.
                </p>
              </Reveal>

              <Reveal delay={200}>
                <p>
                  Proyek pertama saya, NetDQM, adalah aplikasi open source untuk
                  manajemen lab komputer. Aplikasi ini memantau layar siswa,
                  mengirim file, dan menjalankan kuis di jaringan lokal tanpa
                  bergantung pada internet.
                </p>
              </Reveal>

              <Reveal delay={260}>
                <a
                  href={site.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 text-sm font-medium text-accent transition-colors hover:text-accent-soft"
                >
                  Lihat aktivitas saya di GitHub
                  <IconArrowUpRight
                    className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                  <span className="sr-only"> (buka di tab baru)</span>
                </a>
              </Reveal>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:content-start">
            {facts.map((fact, index) => (
              <Reveal key={fact.label} delay={120 + index * 80}>
                <div className="h-full rounded-xl border border-line/80 bg-surface/30 p-5 transition-colors hover:border-accent/30 hover:bg-surface/60">
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted/85">
                    {fact.label}
                  </p>
                  <p className="mt-2 text-sm font-medium text-fg">
                    {fact.value}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
