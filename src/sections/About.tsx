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
                title="Terus belajar, bertumbuh, dan membangun hal yang bermanfaat."
              />
            </Reveal>

            <div className="mt-8 space-y-5 text-pretty leading-relaxed text-muted">
              <Reveal delay={80}>
                <p>
                  Nama saya Muhammad Azzam Bayaanul Haq. Saya lahir pada tahun
                  1999 dan merupakan lulusan jurusan Otomotif SMK Negeri 1
                  Gunung Sindur tahun 2017.
                </p>
              </Reveal>

              <Reveal delay={140}>
                <p>
                  Sejak 2018 saya bekerja di DQM (Darul Qur’an Mulia). Saya
                  pernah bertugas sebagai operator laboratorium komputer dan
                  kini bekerja sebagai teknisi jaringan. Walaupun masih terus
                  mengembangkan kemampuan, saya selalu ingin belajar lebih
                  dalam tentang teknologi. Saya juga sedang menempuh pendidikan
                  S1 Manajemen Keuangan di Universitas Pamulang.
                </p>
              </Reveal>

              <Reveal delay={200}>
                <p>
                  Saya mulai belajar pemrograman dari teman sekantor. Dari
                  proses belajar itu, saya berhasil membuat produk pertama saya,
                  NetDQM, beserta situs untuk mengunduhnya. Sekarang saya sedang
                  mencoba hal-hal baru dan sangat terbuka terhadap saran serta
                  masukan.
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
