"use client";

import { site } from "@/data/site";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { IconArrowUpRight } from "@/components/icons";
import { useT } from "@/components/LanguageProvider";

const facts = [
  { label: "Fokus", en: "Focus", value: "Web & Desktop App" },
  { label: "Stack utama", en: "Main stack", value: "TypeScript · Python" },
  { label: "Basis", en: "Based in", value: site.location },
  { label: "Status", en: "Availability", value: "Terbuka untuk kolaborasi", enValue: "Open to collaboration" },
];

export function About() {
  const t = useT();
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
                eyebrow={t("Tentang Saya", "About Me")}
                title={t("Terus belajar, bertumbuh, dan membangun hal yang bermanfaat.", "Always learning, growing, and building useful things.")}
              />
            </Reveal>

            <div className="mt-8 space-y-5 text-pretty leading-relaxed text-muted">
              <Reveal delay={80}>
                <p>
                  {t("Nama saya Muhammad Azzam Bayaanul Haq. Saya lahir pada tahun 1999 dan merupakan lulusan jurusan Otomotif SMK Negeri 1 Gunung Sindur tahun 2017.", "My name is Muhammad Azzam Bayaanul Haq. I was born in 1999 and graduated from the Automotive program at SMK Negeri 1 Gunung Sindur in 2017.")}
                </p>
              </Reveal>

              <Reveal delay={140}>
                <p>
                  {t("Sejak 2018 saya bekerja di DQM (Darul Qur’an Mulia). Saya pernah bertugas sebagai operator laboratorium komputer dan kini bekerja sebagai teknisi jaringan. Walaupun masih terus mengembangkan kemampuan, saya selalu ingin belajar lebih tentang ilmu teknologi. Saya juga sedang menempuh pendidikan S1 Manajemen Keuangan di Universitas Pamulang.", "I have worked at DQM (Darul Qur’an Mulia) since 2018. I previously worked as a computer lab operator and now work as a network technician. I am still developing my skills and remain eager to learn more about technology. I am also pursuing a bachelor’s degree in Financial Management at Universitas Pamulang.")}
                </p>
              </Reveal>

              <Reveal delay={200}>
                <p>
                  {t("Saya mulai belajar pemrograman dari teman sekantor. Dari proses belajar itu, saya berhasil membuat produk pertama saya, NetDQM, beserta situs untuk mengunduhnya. Sekarang saya sedang mencoba hal-hal baru dan sangat terbuka terhadap saran serta masukan.", "I began learning to code from a colleague. Through that learning process, I built my first product, NetDQM, along with its download website. I am now exploring new things and welcome suggestions and feedback.")}
                </p>
              </Reveal>

              <Reveal delay={260}>
                <a
                  href={site.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 text-sm font-medium text-accent transition-colors hover:text-accent-soft"
                >
                  {t("Lihat aktivitas saya di GitHub", "View my activity on GitHub")}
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
                    {t(fact.label, fact.en)}
                  </p>
                  <p className="mt-2 text-sm font-medium text-fg">
                    {t(fact.value, fact.enValue ?? fact.value)}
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
