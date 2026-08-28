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
  /* Low-quality placeholder for the biography portrait, which is a different
     frame from the hero. */
  lqipPortrait:
    "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDABQODxIPDRQSEBIXFRQYHjIhHhwcHj0sLiQySUBMS0dARkVQWnNiUFVtVkVGZIhlbXd7gYKBTmCNl4x9lnN+gXz/2wBDARUXFx4aHjshITt8U0ZTfHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHz/wAARCAASAAwDAREAAhEBAxEB/8QAFgABAQEAAAAAAAAAAAAAAAAAAwEF/8QAHxABAAEEAgMBAAAAAAAAAAAAAQIAAxEhMUEEErEi/8QAFgEAAwAAAAAAAAAAAAAAAAAAAAEC/8QAGREBAQADAQAAAAAAAAAAAAAAAAECETFB/9oADAMBAAIRAxEAPwDP9IRH2U/OsHLkwfaNXw5r1WyZ1xQRCN24TbEWSR6O6cyk6NW8JDEYRF3jeaQD4kkjcBevtRkvFHlqkP/Z",
  lqip:
    "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQEBLAEsAAD/2wBDABQODxIPDRQSEBIXFRQYHjIhHhwcHj0sLiQySUBMS0dARkVQWnNiUFVtVkVGZIhlbXd7gYKBTmCNl4x9lnN+gXz/2wBDARUXFx4aHjshITt8U0ZTfHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHz/wAARCAAJABADASIAAhEBAxEB/8QAFwAAAwEAAAAAAAAAAAAAAAAAAAMEBf/EAB8QAAICAQQDAAAAAAAAAAAAAAECAAMRBCFhcTE0Qv/EABUBAQEAAAAAAAAAAAAAAAAAAAAB/8QAFhEAAwAAAAAAAAAAAAAAAAAAABFB/9oADAMBAAIRAxEAPwDPdStLsgywU4HMdZVQrUrQCCas2cnbfvzAfPcj0vv3Sqhw/9k=",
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
