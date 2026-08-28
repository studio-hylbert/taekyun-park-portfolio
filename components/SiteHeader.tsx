"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav, site } from "@/content/site";

/**
 * Two-tier header: a thin utility bar on top carrying contact and affiliation,
 * then the branding and primary nav, which can be overlaid on the homepage hero
 * image via the `overlay` prop.
 */
export default function SiteHeader({ overlay = false }: { overlay?: boolean }) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const tone = overlay ? "text-white" : "text-ink";
  const ruleTone = overlay ? "border-white/20" : "border-rule";

  return (
    <>
      {/* Utility bar */}
      <div
        className={`hidden border-b md:block ${ruleTone} ${
          overlay ? "bg-transparent" : "bg-paper"
        }`}
      >
        <div className="mx-auto w-full max-w-[100rem] flex items-center justify-between px-gutter py-3">
          <a
            href={`mailto:${site.email}`}
            className={`eyebrow link-underline ${
              overlay ? "text-white/70 hover:text-white" : "text-ink-muted hover:text-ink"
            } transition-colors`}
          >
            {site.email}
          </a>
          <span
            className={`eyebrow ${overlay ? "text-white/50" : "text-ink-muted"}`}
          >
            {site.affiliation}
          </span>
        </div>
      </div>

      {/* Branding + primary nav */}
      <header
        className={overlay ? "" : `border-b bg-paper ${ruleTone}`}
      >
        <div className="mx-auto w-full max-w-[100rem] flex items-center justify-between gap-8 px-gutter py-6 md:py-8">
          <Link href="/" className="group block shrink-0">
            <span
              className={`block font-serif text-[1.75rem] leading-none tracking-[0.025em] md:text-[2rem] ${tone}`}
            >
              {site.name}
            </span>
            <span
              className={`mt-2 block font-serif text-base italic leading-none ${
                overlay ? "text-white/70" : "text-ink-muted"
              }`}
            >
              {site.tagline}
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:block" aria-label="Primary">
            <ul className="flex items-center gap-9">
              {nav.map((item) => {
                const active =
                  pathname === item.href || pathname.startsWith(item.href + "/");
                return (
                  <li key={item.href} className="group relative">
                    <Link
                      href={item.href}
                      className={`eyebrow inline-block py-2 transition-colors duration-200 ${
                        overlay
                          ? active
                            ? "text-white"
                            : "text-white/70 hover:text-white"
                          : active
                            ? "text-ink"
                            : "text-ink-soft hover:text-ink"
                      }`}
                    >
                      {item.label}
                    </Link>
                    {item.children && (
                      <div className="invisible absolute left-1/2 top-full z-20 -translate-x-1/2 pt-1 opacity-0 transition-opacity duration-200 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                        <ul className="min-w-56 border border-rule bg-paper py-2 shadow-[0_12px_40px_rgba(0,0,0,0.08)]">
                          {item.children.map((child) => (
                            <li key={child.href}>
                              <Link
                                href={child.href}
                                className={`block px-5 py-2 font-serif text-[0.95rem] transition-colors ${
                                  pathname === child.href
                                    ? "text-ink"
                                    : "text-ink-soft hover:text-ink"
                                }`}
                              >
                                {child.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Mobile toggle */}
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
            aria-expanded={menuOpen}
            className={`eyebrow lg:hidden ${
              overlay ? "text-white" : "text-ink"
            }`}
          >
            Menu
          </button>
        </div>
      </header>

      {/* Mobile overlay menu */}
      {menuOpen && (
        <div className="animate-fade-in-quick fixed inset-0 z-50 flex flex-col bg-ink text-white lg:hidden">
          <div className="flex items-center justify-between px-gutter py-6">
            <Link
              href="/"
              onClick={() => setMenuOpen(false)}
              className="font-serif text-[1.5rem] leading-none tracking-[0.025em]"
            >
              {site.name}
            </Link>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close menu"
              className="eyebrow text-white/70 hover:text-white"
            >
              Close
            </button>
          </div>
          <nav
            className="flex-1 overflow-y-auto px-gutter py-8"
            aria-label="Mobile"
          >
            <ul className="space-y-8">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="block font-serif text-3xl leading-tight"
                  >
                    {item.label}
                  </Link>
                  {item.children && (
                    <ul className="mt-3 space-y-2 border-l border-white/20 pl-4">
                      {item.children.map((child) => (
                        <li key={child.href}>
                          <Link
                            href={child.href}
                            onClick={() => setMenuOpen(false)}
                            className="block font-serif text-lg text-white/60"
                          >
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </nav>
          <div className="px-gutter py-8">
            <a href={`mailto:${site.email}`} className="eyebrow text-white/50">
              {site.email}
            </a>
          </div>
        </div>
      )}
    </>
  );
}
