import type { Work } from "@/content/works";

export function WorkRow({
  work,
  showYear = true,
}: {
  work: Work;
  showYear?: boolean;
}) {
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
        <WorkRow
          key={`${work.title}-${work.year}`}
          work={work}
          showYear={showYear}
        />
      ))}
    </ul>
  );
}
