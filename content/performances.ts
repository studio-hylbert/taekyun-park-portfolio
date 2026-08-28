export type Performance = {
  year: number;
  /** Work performed, as announced. */
  work: string;
  scoring?: string;
  venue?: string;
  location: string;
};

/** Performances of Park's own works, most recent first. */
export const performances: Performance[] = [
  { year: 2025, work: "Mass", scoring: "for a cappella", location: "South Korea" },
  {
    year: 2025,
    work: "Invisible Love",
    scoring: "for Soprano, Chorus, Piano, and Orchestra",
    location: "South Korea",
  },
  {
    year: 2025,
    work: "From Everest to the Pacific Ocean",
    scoring: "for Piano",
    location: "South Korea",
  },
  {
    year: 2024,
    work: "A Small Sailboat on Serene Sea",
    scoring: "for Orchestra",
    location: "South Korea",
  },
  {
    year: 2024,
    work: "Journey to the Inner Universe with Voyager 1",
    scoring: "for Violin, Viola, Cello, and Double Bass",
    location: "South Korea",
  },
  {
    year: 2024,
    work: "Pieces of Imperfect Emotions",
    scoring: "for Flute and Piano",
    location: "South Korea",
  },
  { year: 2023, work: "A Strange Story", scoring: "for Orchestra", location: "South Korea" },
  { year: 2020, work: "Love", scoring: "for Chorus and Piano", location: "South Korea" },
  {
    year: 2020,
    work: "By Selling This Sadness",
    scoring: "for Soprano and Piano",
    location: "South Korea",
  },
  { year: 2019, work: "I Will", scoring: "for Chorus and Piano", location: "South Korea" },
  { year: 2019, work: "Faraway I Pray", scoring: "for Chorus and Piano", location: "South Korea" },
  { year: 2019, work: "Csàrdàs", scoring: "for Saxophone Quintet", location: "South Korea" },
  { year: 2018, work: "Love", scoring: "for Three Tenors and Piano", location: "South Korea" },
  {
    year: 2015,
    work: "Thinking of You Was My Life",
    scoring: "for Soprano, Tenor, and String Quartet",
    location: "South Korea",
  },
  { year: 2014, work: "Vocalize", scoring: "for Soprano, Oboe, and Piano", location: "South Korea" },
  {
    year: 2014,
    work: "L'ulteriore in Avanti",
    scoring: "for Oboe and Piano",
    location: "South Korea",
  },
];

export type ArrangingCredit = {
  period: string;
  title: string;
  detail?: string;
};

export const arranging: ArrangingCredit[] = [
  { period: "2024 – Present", title: "Busan-jin Church Chorus" },
  {
    period: "2024",
    title: "2nd Busan Education Choral Festival",
    detail: "for Yangjeoung Elementary School",
  },
  { period: "2023 – 2024", title: "Entrance and Closing Songs", detail: "for Busan-jin Church" },
  {
    period: "2023",
    title: "Special Anthem Ensemble for Thanksgiving Day",
    detail: "Busan Pungseonghan Church",
  },
  {
    period: "2023",
    title: "Family Opera “Hansel and Gretel”",
    detail: "12th Annual Concert of Busan Nam-gu Boys and Girls Choir",
  },
  {
    period: "2019",
    title: "Christmas Cantata “Made a Love Way”",
    detail: "by Mary McDonald & Jay Rose, for Busan-jin Church",
  },
];

export function performancesByYear(): { year: number; items: Performance[] }[] {
  const years = Array.from(new Set(performances.map((p) => p.year))).sort((a, b) => b - a);
  return years.map((year) => ({ year, items: performances.filter((p) => p.year === year) }));
}
