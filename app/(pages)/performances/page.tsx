import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import { performancesByYear } from "@/content/performances";

export const metadata = { title: "Performances" };

export default function PerformancesPage() {
  const groups = performancesByYear();

  return (
    <>
      <PageHeader
        eyebrow="Performances"
        title="Premieres & performances"
        intro="Public performances of Taekyun Park's works. To have a performance listed, or to correct an existing entry, please get in touch."
      />

      <div className="mx-auto w-full max-w-[100rem] px-gutter py-16 md:py-24">
        <nav className="mb-16 flex flex-wrap gap-x-8 gap-y-3" aria-label="Related">
          <Link
            href="/performances/arranging"
            className="eyebrow border-b border-ink/30 pb-0.5 transition-colors hover:border-ink"
          >
            Arranging credits
          </Link>
          <Link
            href="/contact"
            className="eyebrow text-ink-muted transition-colors hover:text-ink"
          >
            Submit a performance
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
              <ul className="divide-y divide-rule border-t border-rule">
                {group.items.map((p, i) => (
                  <li key={i} className="py-5">
                    <p className="font-serif text-xl leading-snug text-ink">
                      {p.work}
                    </p>
                    {p.scoring && (
                      <p className="mt-1 text-[0.95rem] text-ink-muted">
                        {p.scoring}
                      </p>
                    )}
                    <p className="mt-1 text-[0.95rem] text-ink-muted">
                      {[p.venue, p.location].filter(Boolean).join(" · ")}
                    </p>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
