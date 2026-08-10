interface SectionTitleProps {
  eyebrow: string;
  title: string;
  description?: string;
  id?: string;
}

export function SectionTitle({ eyebrow, title, description, id }: SectionTitleProps) {
  return (
    <header className="mb-10 max-w-2xl">
      <div className="mb-4 flex items-center gap-3">
        <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
        <span className="eyebrow">{eyebrow}</span>
        <span aria-hidden="true" className="h-px flex-1 bg-line" />
      </div>
      <h2 id={id} className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
        {title}
      </h2>
      {description && <p className="mt-4 text-[0.98rem] leading-relaxed text-muted">{description}</p>}
    </header>
  );
}
