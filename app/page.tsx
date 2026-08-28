import Link from "next/link";
import Hero from "@/components/Hero";
import VideoGallery from "@/components/VideoGallery";
import SiteFooter from "@/components/SiteFooter";
import { bioShort } from "@/content/bio";
import { performances } from "@/content/performances";
import { videos } from "@/content/videos";
import { works } from "@/content/works";

const featured = [
  "A Small Sailboat on Serene Sea",
  "Journey to the Inner Universe with Voyager 1",
  "From Everest to the Pacific Ocean",
  "Mass",
];

export default function Home() {
  const featuredWorks = featured
    .map((title) => works.find((w) => w.title === title))
    .filter((w): w is NonNullable<typeof w> => Boolean(w));

  return (
    <>
      <Hero />

      <main>
        {/* Introduction */}
        <section className="mx-auto w-full max-w-[100rem] grid gap-12 px-gutter py-24 md:grid-cols-[14rem_1fr] md:py-32">
          <p className="eyebrow text-ink-muted">Introduction</p>
          <div>
            <div className="max-w-[38rem] space-y-6 text-[1.125rem] leading-[1.75] text-ink-soft">
              {bioShort.map((p, i) => (
                <p key={i} className={i === 0 ? "text-ink" : undefined}>
                  {p}
                </p>
              ))}
            </div>
            <Link
              href="/biography"
              className="eyebrow mt-10 inline-block border-b border-ink/30 pb-1 transition-colors hover:border-ink"
            >
              Read the full biography
            </Link>
          </div>
        </section>

        {/* Selected works */}
        <section className="border-t border-rule bg-paper-alt">
          <div className="mx-auto w-full max-w-[100rem] grid gap-12 px-gutter py-24 md:grid-cols-[14rem_1fr] md:py-32">
            <p className="eyebrow text-ink-muted">Selected Works</p>
            <div>
              <ul className="max-w-[46rem] divide-y divide-rule border-t border-rule">
                {featuredWorks.map((work) => (
                  <li
                    key={`${work.title}-${work.year}`}
                    className="flex flex-col gap-1 py-6 md:flex-row md:items-baseline md:gap-8"
                  >
                    <span className="eyebrow w-16 shrink-0 text-ink-muted">
                      {work.year}
                    </span>
                    <span className="flex-1">
                      <span className="block font-serif text-xl leading-snug text-ink">
                        {work.title}
                      </span>
                      <span className="mt-1 block text-[0.95rem] text-ink-muted">
                        {work.scoring}
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
              <Link
                href="/works"
                className="eyebrow mt-10 inline-block border-b border-ink/30 pb-1 transition-colors hover:border-ink"
              >
                All {works.length} works
              </Link>
            </div>
          </div>
        </section>

        {/* Watch */}
        <section className="mx-auto w-full max-w-[100rem] grid gap-12 px-gutter py-24 md:grid-cols-[14rem_1fr] md:py-32">
          <p className="eyebrow text-ink-muted">Watch</p>
          <div>
            <div className="max-w-[60rem]">
              <VideoGallery videos={videos.slice(0, 2)} />
            </div>
            <Link
              href="/media"
              className="eyebrow mt-12 inline-block border-b border-ink/30 pb-1 transition-colors hover:border-ink"
            >
              All {videos.length} recordings
            </Link>
          </div>
        </section>

        {/* Recent performances */}
        <section className="mx-auto w-full max-w-[100rem] grid gap-12 px-gutter py-24 md:grid-cols-[14rem_1fr] md:py-32">
          <p className="eyebrow text-ink-muted">Recent Performances</p>
          <div>
            <ul className="max-w-[46rem] divide-y divide-rule border-t border-rule">
              {performances.slice(0, 4).map((p, i) => (
                <li
                  key={i}
                  className="flex flex-col gap-1 py-6 md:flex-row md:items-baseline md:gap-8"
                >
                  <span className="eyebrow w-16 shrink-0 text-ink-muted">
                    {p.year}
                  </span>
                  <span className="flex-1">
                    <span className="block font-serif text-xl leading-snug text-ink">
                      {p.work}
                    </span>
                    <span className="mt-1 block text-[0.95rem] text-ink-muted">
                      {p.scoring} · {p.location}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
            <Link
              href="/performances"
              className="eyebrow mt-10 inline-block border-b border-ink/30 pb-1 transition-colors hover:border-ink"
            >
              Performance history
            </Link>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
