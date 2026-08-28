import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import WorkList, { PerformedLegend } from "@/components/WorkList";
import { works, worksByYear } from "@/content/works";

export const metadata = { title: "Works by Date" };

export default function WorksChronologicalPage() {
  const groups = worksByYear();

  return (
    <>
      <PageHeader
        eyebrow="Works"
        title="Works by date"
        intro={`All ${works.length} works in reverse chronological order.`}
      />

      <div className="mx-auto w-full max-w-[100rem] px-gutter py-16 md:py-24">
        <nav className="mb-16" aria-label="Alternate view">
          <Link
            href="/works"
            className="eyebrow border-b border-ink/30 pb-0.5 transition-colors hover:border-ink"
          >
            By genre
          </Link>
        </nav>

        <div className="max-w-[52rem] space-y-14">
          {groups.map((group) => (
            <section
              key={group.year}
              className="grid gap-4 md:grid-cols-[8rem_1fr] md:gap-8"
            >
              <h2 className="font-serif text-3xl leading-none text-ink-muted md:pt-4">
                {group.year}
              </h2>
              <WorkList items={group.items} showYear={false} />
            </section>
          ))}
        </div>

        <PerformedLegend />
      </div>
    </>
  );
}
