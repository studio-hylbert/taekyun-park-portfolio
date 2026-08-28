import type { Work } from "@/content/works";

export function WorkRow({ work, showYear = true }: { work: Work; showYear?: boolean }) {
  return (
    <li className="flex flex-col gap-1 py-5 md:flex-row md:items-baseline md:gap-8">
      {showYear && (
        <span className="eyebrow w-16 shrink-0 pt-1 text-ink-muted">
          {work.year}
        </span>
      )}
      <span className="flex-1">
        <span className="block font-serif text-xl leading-snug text-ink">
          {work.title}
          {work.performed && (
            <span
              className="ml-1.5 align-super text-[0.7em] text-ink-muted"
              aria-label="premiered"
              title="Performed publicly"
            >
              ✳
            </span>
          )}
        </span>
        <span className="mt-1 block text-[0.95rem] text-ink-muted">
          {work.scoring}
        </span>
      </span>
    </li>
  );
}

export default function WorkList({
  items,
  showYear = true,
}: {
  items: Work[];
  showYear?: boolean;
}) {
  return (
    <ul className="divide-y divide-rule border-t border-rule">
      {items.map((work) => (
        <WorkRow key={`${work.title}-${work.year}`} work={work} showYear={showYear} />
      ))}
    </ul>
  );
}

export function PerformedLegend() {
  return (
    <p className="mt-10 text-[0.9rem] text-ink-muted">
      <span aria-hidden className="mr-1.5">
        ✳
      </span>
      Marks works that have received a public performance.
    </p>
  );
}
