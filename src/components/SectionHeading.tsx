type SectionHeadingProps = {
  id: string;
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
  /** Halaman mandiri memakai 1 agar judul utama menjadi <h1>; beranda memakai 2. */
  level?: 1 | 2;
};

export function SectionHeading({
  id,
  index,
  eyebrow,
  title,
  description,
  level = 2,
}: SectionHeadingProps) {
  const Heading = level === 1 ? "h1" : "h2";

  return (
    <div className="max-w-2xl">
      <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-accent">
        <span className="text-muted">{index}</span>
        <span className="h-px w-8 bg-accent/50" aria-hidden="true" />
        {eyebrow}
      </p>
      <Heading
        id={id}
        className="mt-4 text-balance text-3xl font-semibold tracking-tight text-fg sm:text-4xl"
      >
        {title}
      </Heading>
      {description ? (
        <p className="mt-4 text-pretty leading-relaxed text-muted">
          {description}
        </p>
      ) : null}
    </div>
  );
}
