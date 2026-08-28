export default function PageHeader({
  title,
  eyebrow,
  intro,
}: {
  title: string;
  eyebrow?: string;
  intro?: string;
}) {
  return (
    <header className="border-b border-rule">
      <div className="mx-auto w-full max-w-[100rem] px-gutter pb-12 pt-16 md:pb-16 md:pt-24">
        {eyebrow && <p className="eyebrow mb-5 text-ink-muted">{eyebrow}</p>}
        <h1 className="max-w-3xl font-serif text-[clamp(2.5rem,6vw,4.5rem)] leading-[1.05] tracking-[-0.01em]">
          {title}
        </h1>
        {intro && (
          <p className="mt-8 max-w-2xl text-lg text-ink-soft md:text-xl">{intro}</p>
        )}
      </div>
    </header>
  );
}
