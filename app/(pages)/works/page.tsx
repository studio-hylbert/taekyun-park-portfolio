import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import WorkList from "@/components/WorkList";
import { genreLabels, works, worksByGenre } from "@/content/works";

export const metadata = { title: "Works by Genre" };

export default function WorksPage() {
  const groups = worksByGenre().filter((g) => g.items.length > 0);

  return (
    <>
      <PageHeader
        eyebrow="Works"
        title="Works by genre"
        intro={`A catalogue of ${works.length} works, from orchestra to solo piano.`}
      />

      <div className="mx-auto w-full max-w-[100rem] px-gutter py-16 md:py-24">
        <nav
          className="mb-16 flex max-w-[52rem] flex-wrap gap-x-8 gap-y-3"
          aria-label="Jump to genre"
        >
          {groups.map((group) => (
            <a
              key={group.genre}
              href={`#${group.genre}`}
              className="eyebrow text-ink-muted transition-colors hover:text-ink"
            >
              {genreLabels[group.genre]}
              <span className="ml-1.5 normal-case tracking-normal">
                ({group.items.length})
              </span>
            </a>
          ))}
          <Link
            href="/works/chronological"
            className="eyebrow border-b border-ink/30 pb-0.5 transition-colors hover:border-ink"
          >
            By date
          </Link>
        </nav>

        <div className="max-w-[52rem] space-y-20">
          {groups.map((group) => (
            <section
              key={group.genre}
              id={group.genre}
              className="scroll-mt-24"
            >
              <h2 className="eyebrow mb-6 text-ink">
                {genreLabels[group.genre]}
              </h2>
              <WorkList items={group.items} />
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
