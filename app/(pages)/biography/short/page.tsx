import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import Prose from "@/components/Prose";
import { bioShort, bioUpdated } from "@/content/bio";

export const metadata = { title: "Short Biography" };

export default function ShortBiographyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Biography"
        title="Short biography"
        intro="A condensed version for programme books and press releases."
      />

      <div className="mx-auto w-full max-w-[100rem] px-gutter py-16 md:py-24">
        <Prose paragraphs={bioShort} />

        <div className="mt-16 border-t border-rule pt-6">
          <p className="eyebrow text-ink-muted">{bioUpdated}</p>
          <Link
            href="/biography"
            className="eyebrow mt-8 inline-block border-b border-ink/30 pb-1 transition-colors hover:border-ink"
          >
            Full version
          </Link>
        </div>
      </div>
    </>
  );
}
