"use client";

import type { ReactNode } from "react";
import { Feedback } from "@/components/Feedback";
import Image from "next/image";
import { site } from "@/data/site";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import {
  IconArrowUpRight,
  IconGithub,
  IconInstagram,
  IconMessageCircle,
  IconMail,
  IconMapPin,
  IconSparkles,
} from "@/components/icons";
import { useT } from "@/components/LanguageProvider";

export function Contact() {
  const t = useT();
  const whatsappDigits = site.whatsappNumber.replace(/\D/g, "");
  const whatsappIntlNumber = whatsappDigits.startsWith("0")
    ? `62${whatsappDigits.slice(1)}`
    : whatsappDigits;
  const whatsappUrl = `https://wa.me/${whatsappIntlNumber}`;

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative scroll-mt-24 border-t border-line/50 py-24 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-line/80 bg-surface/40 px-6 py-12 sm:px-12 sm:py-16">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
            >
              <div className="absolute inset-0 bg-grid opacity-20 [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_70%)]" />
              <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-accent/10 blur-[110px]" />
            </div>

            <div className="relative grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
              <div>
                <SectionHeading
                  id="contact-title"
                  index="05"
                  eyebrow={t("Kontak", "Contact")}
                  title={t("Punya ide atau proyek? Mari bicara.", "Have an idea or project? Let’s talk.")}
                  description={t("Saya terbuka untuk pekerjaan freelance, kolaborasi open source, atau sekadar bertukar pikiran soal produk dan desain antarmuka.", "I’m open to freelance work, open-source collaboration, or simply exchanging ideas about products and interface design.")}
                />

                <div className="mt-8 flex flex-wrap gap-3">
                  <a
                    href={site.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-ink transition-colors hover:bg-accent-soft"
                  >
                    <IconGithub className="h-4 w-4" aria-hidden="true" />
                    {t("Hubungi lewat GitHub", "Connect on GitHub")}
                    <IconArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    <span className="sr-only"> (buka di tab baru)</span>
                  </a>

                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-ink transition-colors hover:bg-accent-soft"
                  >
                    <IconMessageCircle className="h-4 w-4" aria-hidden="true" />
                    {t("Chat via WhatsApp", "Chat on WhatsApp")}
                    <span className="sr-only"> (buka di tab baru)</span>
                  </a>

                  <a
                    href={site.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-line-strong bg-surface/50 px-5 py-3 text-sm font-medium text-fg transition-colors hover:border-accent/40"
                  >
                    <IconInstagram
                      className="h-4 w-4 text-accent"
                      aria-hidden="true"
                    />
                    Instagram
                    <span className="sr-only"> (buka di tab baru)</span>
                  </a>

                  {site.email ? (
                    <a
                      href={`mailto:${site.email}`}
                      className="inline-flex items-center gap-2 rounded-xl border border-line-strong bg-surface/50 px-5 py-3 text-sm font-medium text-fg transition-colors hover:border-accent/40"
                    >
                      <IconMail
                        className="h-4 w-4 text-accent"
                        aria-hidden="true"
                      />
                      {t("Kirim Email", "Send Email")}
                    </a>
                  ) : null}
                </div>
              </div>

              <div className="space-y-4">
                <ul className="divide-y divide-line/70 overflow-hidden rounded-2xl border border-line/70 bg-ink/50">
                  <ContactRow
                    icon={<IconMessageCircle className="h-4 w-4" />}
                    label="WhatsApp Business"
                    value={`+62 ${site.whatsappNumber.slice(1, 4)} ${site.whatsappNumber.slice(4, 8)} ${site.whatsappNumber.slice(8)}`}
                    href={whatsappUrl}
                    external
                  />
                  <ContactRow
                    icon={<IconGithub className="h-4 w-4" />}
                    label="GitHub"
                    value={`@${site.handle}`}
                    href={site.github}
                    external
                  />
                  <ContactRow
                    icon={<IconMapPin className="h-4 w-4" />}
                    label={t("Lokasi", "Location")}
                    value={site.location}
                  />
                  <ContactRow
                    icon={<IconSparkles className="h-4 w-4" />}
                    label={t("Status", "Availability")}
                    value={t(site.availability, "Open to collaboration")}
                  />
                  {site.email ? (
                    <ContactRow
                      icon={<IconMail className="h-4 w-4" />}
                      label="Email"
                      value={site.email}
                      href={`mailto:${site.email}`}
                    />
                  ) : null}
                </ul>

                <a
                  href={site.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Buka Instagram @${site.instagramHandle} (buka di tab baru)`}
                  className="group flex items-center gap-4 rounded-2xl border border-line/70 bg-ink/50 p-4 transition-colors hover:border-accent/35 hover:bg-surface/50"
                >
                  <Image
                    src={site.instagramQr}
                    alt={`Kode QR Instagram @${site.instagramHandle}`}
                    width={148}
                    height={169}
                    className="h-[132px] w-[116px] shrink-0 rounded-lg object-cover sm:h-[169px] sm:w-[148px]"
                  />
                  <span className="min-w-0">
                    <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-muted/85">
                      Instagram
                    </span>
                    <span className="mt-1 block whitespace-nowrap text-xs font-medium text-fg sm:text-sm">
                      @{site.instagramHandle}
                    </span>
                    <span className="mt-2 inline-flex items-center gap-1 text-xs text-accent transition-colors group-hover:text-accent-soft">
                      Buka profil
                      <IconArrowUpRight
                        className="h-3.5 w-3.5"
                        aria-hidden="true"
                      />
                    </span>
                  </span>
                </a>
              </div>
            </div>
          </div>
        </Reveal>
        <div className="mt-10">
          <Feedback />
        </div>
      </div>
    </section>
  );
}

type ContactRowProps = {
  icon: ReactNode;
  label: string;
  value: string;
  href?: string;
  external?: boolean;
};

function ContactRow({ icon, label, value, href, external }: ContactRowProps) {
  const content = (
    <>
      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-line/70 bg-surface/60 text-accent">
        {icon}
      </span>
      <span className="min-w-0">
        <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-muted/85">
          {label}
        </span>
        <span className="mt-0.5 block truncate text-sm text-fg">{value}</span>
      </span>
      {href ? (
        <IconArrowUpRight
          className="ml-auto h-4 w-4 shrink-0 text-muted transition-colors group-hover:text-accent"
          aria-hidden="true"
        />
      ) : null}
    </>
  );

  if (!href) {
    return <li className="flex items-center gap-3 px-4 py-4">{content}</li>;
  }

  return (
    <li>
      <a
        href={href}
        {...(external
          ? { target: "_blank", rel: "noopener noreferrer" }
          : {})}
        className="group flex items-center gap-3 px-4 py-4 transition-colors hover:bg-surface/40"
      >
        {content}
        {external ? <span className="sr-only"> (buka di tab baru)</span> : null}
      </a>
    </li>
  );
}
