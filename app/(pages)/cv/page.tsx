import PageHeader from "@/components/PageHeader";
import { cv } from "@/content/cv";
import { bioUpdated } from "@/content/bio";

export const metadata = { title: "Curriculum Vitae" };

export default function CvPage() {
  return (
    <>
      <PageHeader
        eyebrow="Curriculum Vitae"
        title="Curriculum vitae"
        intro="Education, awards, study, and professional engagements."
      />

      <div className="mx-auto w-full max-w-[100rem] px-gutter py-16 md:py-24">
        <div className="max-w-[52rem] space-y-20">
          {cv.map((section) => (
            <section key={section.heading}>
              <h2 className="font-serif text-[2rem] leading-none text-ink">
                {section.heading}
              </h2>
              <div className="mt-8 space-y-10">
                {section.groups.map((group, gi) => (
                  <div key={gi}>
                    {group.subheading && (
                      <h3 className="eyebrow mb-4 text-ink-muted">
                        {group.subheading}
                      </h3>
                    )}
                    <ul className="divide-y divide-rule border-t border-rule">
                      {group.entries.map((entry, ei) => (
                        <li
                          key={ei}
                          className="flex flex-col gap-1 py-5 md:flex-row md:items-baseline md:gap-8"
                        >
                          <span className="eyebrow w-36 shrink-0 pt-1 text-ink-muted">
                            {entry.period}
                          </span>
                          <span className="flex-1">
                            <span className="block text-[1.0625rem] leading-snug text-ink">
                              {entry.title}
                            </span>
                            {entry.detail && (
                              <span className="mt-1 block text-[0.95rem] text-ink-muted">
                                {entry.detail}
                              </span>
                            )}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>

        <p className="eyebrow mt-20 max-w-[52rem] border-t border-rule pt-6 text-ink-muted">
          {bioUpdated}
        </p>
      </div>
    </>
  );
}
