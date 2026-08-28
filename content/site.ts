export const site = {
  name: "TAEKYUN PARK",
  nameKo: "박태균",
  tagline: "Composer",
  role: "Composer, Arranger, Educator",
  /* Contact is email-only by choice: no telephone or postal address. */
  email: "tp7843@necmusic.edu",
  emailAlt: "qkrxorbs9595@gmail.com",
  affiliation: "New England Conservatory",
  /* Set NEXT_PUBLIC_SITE_URL once the domain is registered. Until then this
     falls back to localhost, which keeps sitemap.xml and the Open Graph tags
     internally consistent instead of advertising a domain that does not exist. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  pullQuote: {
    lines: [
      "Music that traces the shape",
      "of an inner journey,",
      "from the smallest sailboat",
      "to the far edge of the solar system.",
    ],
    attribution: "",
  },
} as const;

export type NavItem = {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
};

export const nav: NavItem[] = [
  {
    label: "Biography",
    href: "/biography",
    children: [
      { label: "Full", href: "/biography" },
      { label: "Short", href: "/biography/short" },
    ],
  },
  {
    label: "Works",
    href: "/works",
    children: [
      { label: "Works by Genre", href: "/works" },
      { label: "Works by Date", href: "/works/chronological" },
    ],
  },
  {
    label: "Performances",
    href: "/performances",
    children: [
      { label: "Premieres & Performances", href: "/performances" },
      { label: "Arranging", href: "/performances/arranging" },
    ],
  },
  { label: "Media", href: "/media" },
  { label: "CV", href: "/cv" },
  { label: "Contact", href: "/contact" },
];
