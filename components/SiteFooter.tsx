import Link from "next/link";
import { nav, site } from "@/content/site";

export default function SiteFooter() {
  return (
    <footer className="mt-32 border-t border-rule bg-paper-alt">
      <div className="mx-auto w-full max-w-[100rem] grid gap-12 px-gutter py-16 md:grid-cols-[1fr_auto]">
        <div>
          <p className="font-serif text-[1.5rem] leading-none tracking-[0.025em]">
            {site.name}
          </p>
          <p className="mt-2 font-serif text-base italic text-ink-muted">
            {site.tagline}
          </p>
          <div className="mt-6 space-y-1 text-[0.95rem] text-ink-soft">
            {[site.email, site.emailAlt].map((address) => (
              <p key={address}>
                <a
                  href={`mailto:${address}`}
                  className="link-underline transition-colors hover:text-ink"
                >
                  {address}
                </a>
              </p>
            ))}
          </div>
        </div>

        <nav aria-label="Footer">
          <ul className="grid grid-cols-2 gap-x-12 gap-y-2 md:grid-cols-1">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="eyebrow text-ink-muted transition-colors hover:text-ink"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="border-t border-rule">
        <div className="mx-auto w-full max-w-[100rem] px-gutter py-6">
          <p className="eyebrow text-ink-muted">
            © {new Date().getFullYear()} {site.name}
          </p>
        </div>
      </div>
    </footer>
  );
}
