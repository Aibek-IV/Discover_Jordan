interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  /** id applied to the heading, for aria-labelledby on the parent section */
  id?: string;
  /** Heading level — use "h1" for the first section on a page */
  as?: "h1" | "h2";
}

/** Consistent, centered heading block used by homepage sections. */
export function SectionHeading({
  eyebrow,
  title,
  description,
  id,
  as: Heading = "h2",
}: SectionHeadingProps) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-secondary">
        {eyebrow}
      </p>
      <Heading
        id={id}
        className="mt-3 font-display text-3xl font-bold tracking-tight text-text sm:text-4xl"
      >
        {title}
      </Heading>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}
