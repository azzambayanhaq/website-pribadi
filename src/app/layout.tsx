import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { site } from "@/data/site";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { MatrixRain } from "@/components/MatrixRain";
import { LanguageProvider } from "@/components/LanguageProvider";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const title = `${site.name} — ${site.role}`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: title,
    template: `%s | ${site.name}`,
  },
  description: site.heroDescription,
  alternates: {
    canonical: "/",
  },
  keywords: [
    "software developer",
    "frontend developer",
    "portofolio",
    "Next.js",
    "TypeScript",
    "Python",
    site.name,
  ],
  authors: [{ name: site.name, url: site.github }],
  creator: site.name,
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: site.url,
    title,
    description: site.heroDescription,
    siteName: site.name,
  },
  twitter: {
    card: "summary",
    title,
    description: site.heroDescription,
  },
};

export const viewport: Viewport = {
  themeColor: "#062c30",
  colorScheme: "light dark",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="id"
      className={`${geistSans.variable} ${geistMono.variable}`}
      data-theme="dark"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <body className="min-h-dvh bg-ink font-sans text-fg antialiased">
        <MatrixRain />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-ink"
        >
          Lewati ke konten utama
        </a>

        <LanguageProvider>
          <Navbar />
          <div className="relative z-10 pl-0 transition-[padding] duration-300 lg:pl-[var(--sidebar-width,16rem)]">
            {children}
            <Footer />
          </div>
        </LanguageProvider>

        <noscript
          dangerouslySetInnerHTML={{
            __html: ".reveal{opacity:1;transform:none}",
          }}
        />
      </body>
    </html>
  );
}
