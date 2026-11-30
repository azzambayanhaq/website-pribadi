import { navItems, site } from "@/data/site";
import Link from "next/link";
import { IconArrowUp, IconGithub } from "@/components/icons";

async function getCurrentYear() {
  "use cache";
  return new Date().getFullYear();
}

export async function Footer() {
  const year = await getCurrentYear();

  return (
    <footer className="border-t border-line/70 bg-ink-soft/60">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
        <div className="flex flex-col gap-10 sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-sm">
            <Link href="/" className="flex items-center gap-3">
              <span className="grid h-9 w-9 place-items-center rounded-lg border border-accent/30 bg-accent/10 font-mono text-sm font-semibold text-accent">
                {site.initials}
              </span>
              <span className="text-sm font-medium text-fg">{site.name}</span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              {site.tagline}
            </p>
          </div>

          <nav aria-label="Navigasi footer">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted/85">
              Navigasi
            </p>
            <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm">
              {navItems.map((item) => (
                <li key={item.id}>
                  <Link
                    href={`/${item.id}`}
                    className="text-muted transition-colors hover:text-accent"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Profil GitHub"
              className="grid h-10 w-10 place-items-center rounded-lg border border-line/80 text-muted transition-colors hover:border-accent/40 hover:text-accent"
            >
              <IconGithub className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#top"
              aria-label="Kembali ke atas"
              className="grid h-10 w-10 place-items-center rounded-lg border border-line/80 text-muted transition-colors hover:border-accent/40 hover:text-accent"
            >
              <IconArrowUp className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-line/60 pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {year} {site.name}. Hak cipta dilindungi.
          </p>
          <p className="font-mono">
            Dibangun dengan Next.js, TypeScript &amp; Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}
