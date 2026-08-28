import Link from "next/link";
import { asset, srcSet } from "@/lib/asset";
import PageHeader from "@/components/PageHeader";
import Prose from "@/components/Prose";
import { bioFull, bioUpdated } from "@/content/bio";
import { site } from "@/content/site";

export const metadata = { title: "Biography" };

export default function BiographyPage() {
  return (
    <>
      <PageHeader eyebrow="Biography" title="Full biography" />

      <div className="mx-auto w-full max-w-[100rem] px-gutter py-16 md:py-24">
        <div className="grid max-w-[62rem] gap-16 md:grid-cols-[minmax(0,38rem)_18rem]">
          <div>
            <Prose paragraphs={bioFull} />

            <div className="mt-16 border-t border-rule pt-6">
              <p className="eyebrow text-ink-muted">{bioUpdated}</p>
              <p className="mt-2 text-[0.95rem] text-ink-muted">
                Please discard any earlier versions.
              </p>
              <Link
                href="/biography/short"
                className="eyebrow mt-8 inline-block border-b border-ink/30 pb-1 transition-colors hover:border-ink"
              >
                Short version
              </Link>
            </div>
          </div>

          <aside className="md:pt-2">
            <img
              src={asset("/images/portrait-1200.jpg")}
              srcSet={srcSet("portrait", [600, 1200])}
              sizes="(min-width: 768px) 18rem, 100vw"
              width={1200}
              height={1800}
              alt={`${site.nameKo} portrait`}
              loading="lazy"
              decoding="async"
              className="w-full bg-paper-alt"
            />
            <p className="mt-4 text-[0.85rem] leading-relaxed text-ink-muted">
              {site.name} · {site.tagline}
            </p>
          </aside>
        </div>
      </div>
    </>
  );
}
