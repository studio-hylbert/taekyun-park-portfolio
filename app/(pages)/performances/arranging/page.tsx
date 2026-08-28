import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import { arranging } from "@/content/performances";

export const metadata = { title: "Arranging" };

export default function ArrangingPage() {
  return (
    <>
      <PageHeader
        eyebrow="Performances"
        title="Arranging"
        intro="Choral and ensemble arrangements written for churches, festivals, and youth choirs in Busan."
      />

      <div className="mx-auto w-full max-w-[100rem] px-gutter py-16 md:py-24">
        <nav className="mb-16" aria-label="Related">
          <Link
            href="/performances"
            className="eyebrow border-b border-ink/30 pb-0.5 transition-colors hover:border-ink"
          >
            Premieres & performances
          </Link>
        </nav>

        <ul className="max-w-[52rem] divide-y divide-rule border-t border-rule">
          {arranging.map((credit, i) => (
            <li
              key={i}
              className="flex flex-col gap-1 py-6 md:flex-row md:items-baseline md:gap-8"
            >
              <span className="eyebrow w-36 shrink-0 pt-1 text-ink-muted">
                {credit.period}
              </span>
              <span className="flex-1">
                <span className="block font-serif text-xl leading-snug text-ink">
                  {credit.title}
                </span>
                {credit.detail && (
                  <span className="mt-1 block text-[0.95rem] text-ink-muted">
                    {credit.detail}
                  </span>
                )}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
