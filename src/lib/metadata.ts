import type { Metadata } from "next";
import { pageCopy } from "@/data/pageCopy";
import { site } from "@/data/site";

const OG_IMAGE_ALT =
  "Potret Azzam dan pratinjau website portofolio Nice Dream";

/**
 * Metadata per halaman agar preview media sosial tidak selalu memakai judul
 * dan URL beranda. Judul/deskripsi diambil dari `pageCopy` supaya tidak
 * duplikat dengan teks yang dipakai toggle bahasa di sisi klien.
 *
 * Metadata server memakai versi Indonesia; setelah hydration, LanguageProvider
 * menyesuaikan `document.title` dan meta description dengan bahasa aktif.
 */
export function pageMetadata(path: string): Metadata {
  const copy = pageCopy[path] ?? pageCopy["/"];
  const fullTitle = `${copy.title} | ${site.name}`;

  return {
    title: copy.title,
    description: copy.description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "id_ID",
      url: new URL(path, site.url).toString(),
      title: fullTitle,
      description: copy.description,
      siteName: site.name,
      images: [
        {
          url: "/opengraph-image",
          width: 1200,
          height: 630,
          alt: OG_IMAGE_ALT,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: copy.description,
      images: [{ url: "/twitter-image", width: 1200, height: 630, alt: OG_IMAGE_ALT }],
    },
  };
}
