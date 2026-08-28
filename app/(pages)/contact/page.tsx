import PageHeader from "@/components/PageHeader";
import { site } from "@/content/site";

export const metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Contact"
        intro="For scores, commissions, performance listings, and press enquiries."
      />

      <div className="mx-auto w-full max-w-[100rem] px-gutter py-16 md:py-24">
        <div className="grid max-w-[68rem] gap-16 md:grid-cols-2">
          <section>
            <h2 className="eyebrow mb-6 text-ink-muted">Direct</h2>
            <dl className="space-y-6">
              <div>
                <dt className="text-[0.9rem] text-ink-muted">
                  Email, {site.affiliation}
                </dt>
                <dd className="mt-1 font-serif text-2xl leading-snug break-words">
                  <a
                    href={`mailto:${site.email}`}
                    className="link-underline transition-colors hover:text-ink"
                  >
                    {site.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-[0.9rem] text-ink-muted">
                  Email, personal
                </dt>
                <dd className="mt-1 font-serif text-2xl leading-snug break-words">
                  <a
                    href={`mailto:${site.emailAlt}`}
                    className="link-underline transition-colors hover:text-ink"
                  >
                    {site.emailAlt}
                  </a>
                </dd>
              </div>
            </dl>
          </section>

          <section>
            <h2 className="eyebrow mb-6 text-ink-muted">Enquiries</h2>
            <div className="space-y-6 text-[1.0625rem] leading-[1.75] text-ink-soft">
              <p>
                Scores and parts are available on request. Please include the
                intended ensemble, venue, and performance date.
              </p>
              <p>
                To add a performance to the{" "}
                <a
                  href="/performances"
                  className="link-underline text-ink transition-colors"
                >
                  performance list
                </a>
                , or to correct an existing entry, send the date, programme, and
                performers.
              </p>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
