import Link from "next/link";
import { asset, srcSet } from "@/lib/asset";
import { site } from "@/content/site";
import SiteHeader from "./SiteHeader";

/**
 * Full-bleed hero.
 *
 * The source portrait is a 2:3 studio frame, so the two crops are art-directed
 * rather than letting one image cover both orientations: a 16:9 head-to-waist
 * crop on desktop with the subject right of centre, and the full vertical frame
 * on narrow screens.
 *
 * This is a `<picture>` rather than two `next/image` elements so that exactly
 * one file is fetched. Two elements toggled with `hidden md:block` would both be
 * preloaded, since a priority image emits a preload link whether or not it is
 * displayed.
 */
export default function Hero() {
  return (
    <section className="relative isolate flex min-h-svh flex-col overflow-hidden bg-ink">
      <picture>
        <source
          media="(min-width: 768px)"
          srcSet={srcSet("hero-wide", [1600, 2880])}
          sizes="100vw"
        />
        <img
          src={asset("/images/hero-portrait-1600.jpg")}
          srcSet={srcSet("hero-portrait", [900, 1600])}
          sizes="100vw"
          alt={`${site.nameKo} portrait`}
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover object-[center_18%] md:object-center"
        />
      </picture>

      {/* Scrim: bottom-up on narrow screens so the copy sits over darkness with
          the face clear above it, left-to-right on wide screens so the empty
          backdrop carries the text and the face is never dimmed. */}
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-t from-ink/95 via-ink/60 to-ink/25 md:bg-gradient-to-r md:from-ink/85 md:via-ink/40 md:to-transparent"
      />
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-56 bg-gradient-to-b from-ink/80 to-transparent"
      />

      <div className="relative z-10 flex min-h-svh flex-col">
        <SiteHeader overlay />

        <div className="mx-auto flex w-full max-w-[100rem] flex-1 items-end px-gutter pb-12 pt-24 md:items-center md:py-16">
          <div className="animate-fade-up max-w-xl">
            <p className="eyebrow text-white/60">{site.role}</p>
            <p className="mt-8 font-serif text-[clamp(1.5rem,3.2vw,2.25rem)] leading-[1.35] text-white">
              {site.pullQuote.lines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </p>
            {site.pullQuote.attribution && (
              <p className="mt-6 font-serif text-base italic text-white/60">
                {site.pullQuote.attribution}
              </p>
            )}

            <div className="mt-12 flex flex-wrap gap-x-8 gap-y-4">
              <Link
                href="/works"
                className="eyebrow border-b border-white/40 pb-1 text-white transition-colors hover:border-white"
              >
                View works
              </Link>
              <Link
                href="/biography"
                className="eyebrow border-b border-transparent pb-1 text-white/70 transition-colors hover:border-white/40 hover:text-white"
              >
                Biography
              </Link>
            </div>
          </div>
        </div>

        <div className="mx-auto hidden w-full max-w-[100rem] px-gutter pb-10 md:block">
          <div className="flex items-center gap-4">
            <span className="eyebrow text-white/50">Scroll</span>
            <span aria-hidden className="h-px w-16 bg-white/40" />
          </div>
        </div>
      </div>
    </section>
  );
}
