export type Genre = "orchestra" | "chorus" | "ensemble" | "duet" | "solo";

export type Work = {
  title: string;
  year: number;
  genre: Genre;
  /** Scoring as written on the score's title page. */
  scoring: string;
  /** Instrument families used for the "by instrument" filter. */
  instruments: string[];
  /**
   * True when the work has received a public performance. Recorded for
   * reference and cross-checking against `performances.ts`; the listings do not
   * mark it, so a premiered work and an unperformed one read alike on the page.
   */
  performed: boolean;
};

export const genreLabels: Record<Genre, string> = {
  orchestra: "Orchestra",
  chorus: "Chorus & Voice",
  ensemble: "Ensemble",
  duet: "Duet",
  solo: "Solo",
};

/** Display order for genre-grouped views. */
export const genreOrder: Genre[] = ["orchestra", "chorus", "ensemble", "duet", "solo"];

export const works: Work[] = [
  // Orchestra
  {
    title: "A Small Sailboat on Serene Sea",
    year: 2024,
    genre: "orchestra",
    scoring: "for Orchestra",
    instruments: ["orchestra"],
    performed: true,
  },
  {
    title: "A Strange Story",
    year: 2023,
    genre: "orchestra",
    scoring: "for Orchestra",
    instruments: ["orchestra"],
    performed: true,
  },

  // Chorus & Voice
  {
    title: "Mass",
    year: 2025,
    genre: "chorus",
    scoring: "for a cappella",
    instruments: ["chorus"],
    performed: true,
  },
  {
    title: "Invisible Love",
    year: 2025,
    genre: "chorus",
    scoring: "for Soprano, Chorus, Piano, and Orchestra",
    instruments: ["voice", "chorus", "piano", "orchestra"],
    performed: true,
  },
  {
    title: "Love",
    year: 2020,
    genre: "chorus",
    scoring: "for Chorus and Piano",
    instruments: ["chorus", "piano"],
    performed: true,
  },
  {
    title: "I Will",
    year: 2019,
    genre: "chorus",
    scoring: "for Chorus and Piano",
    instruments: ["chorus", "piano"],
    performed: true,
  },
  {
    title: "Faraway I Pray",
    year: 2019,
    genre: "chorus",
    scoring: "for Chorus and Piano",
    instruments: ["chorus", "piano"],
    performed: true,
  },

  // Ensemble
  {
    title: "Journey to the Inner Universe with Voyager 1",
    year: 2024,
    genre: "ensemble",
    scoring: "for Violin, Viola, Cello, and Double Bass",
    instruments: ["strings"],
    performed: true,
  },
  {
    title: "A Sunflower in the Middle of Desert",
    year: 2022,
    genre: "ensemble",
    scoring: "for String Quartet",
    instruments: ["strings"],
    performed: false,
  },
  {
    title: "I Want to Meet You",
    year: 2021,
    genre: "ensemble",
    scoring: "for Flute, Cello, and Harp",
    instruments: ["winds", "strings", "harp"],
    performed: false,
  },
  {
    title: "Pacific Ocean",
    year: 2021,
    genre: "ensemble",
    scoring: "for Clarinet in B♭, Violin I, Violin II, and Cello",
    instruments: ["winds", "strings"],
    performed: false,
  },
  {
    title: "The Emotional Line II",
    year: 2020,
    genre: "ensemble",
    scoring: "for Violin, Cello, and Piano",
    instruments: ["strings", "piano"],
    performed: true,
  },
  {
    title: "Csàrdàs",
    year: 2019,
    genre: "ensemble",
    scoring: "for Saxophone Quintet",
    instruments: ["winds"],
    performed: true,
  },
  {
    title: "The Emotional Line I",
    year: 2019,
    genre: "ensemble",
    scoring: "for Voice, Violin, Alto Saxophone, and Piano",
    instruments: ["voice", "strings", "winds", "piano"],
    performed: true,
  },
  {
    title: "Around the World",
    year: 2018,
    genre: "ensemble",
    scoring: "for Woodwind Quintet",
    instruments: ["winds"],
    performed: false,
  },
  {
    title: "Love",
    year: 2018,
    genre: "ensemble",
    scoring: "for Three Tenors and Piano",
    instruments: ["voice", "piano"],
    performed: true,
  },
  {
    title: "An Amusement Park",
    year: 2015,
    genre: "ensemble",
    scoring: "for Flute, Violin, and Piano",
    instruments: ["winds", "strings", "piano"],
    performed: true,
  },
  {
    title: "Thinking of You Was My Life",
    year: 2015,
    genre: "ensemble",
    scoring: "for Soprano, Tenor, and String Quartet",
    instruments: ["voice", "strings"],
    performed: true,
  },
  {
    title: "Vocalize",
    year: 2014,
    genre: "ensemble",
    scoring: "for Soprano, Oboe, and Piano",
    instruments: ["voice", "winds", "piano"],
    performed: true,
  },

  // Duet
  {
    title: "Pieces of Imperfect Emotions",
    year: 2024,
    genre: "duet",
    scoring: "for Flute and Piano",
    instruments: ["winds", "piano"],
    performed: true,
  },
  {
    title: "By Selling This Sadness",
    year: 2020,
    genre: "duet",
    scoring: "for Soprano and Piano",
    instruments: ["voice", "piano"],
    performed: true,
  },
  {
    title: "L'ulteriore in Avanti",
    year: 2014,
    genre: "duet",
    scoring: "for Oboe and Piano",
    instruments: ["winds", "piano"],
    performed: true,
  },
  {
    title: "Last Year Was a Winter Day",
    year: 2014,
    genre: "duet",
    scoring: "for Cello and Piano",
    instruments: ["strings", "piano"],
    performed: true,
  },

  // Solo
  {
    title: "From Everest to the Pacific Ocean",
    year: 2025,
    genre: "solo",
    scoring: "for Piano",
    instruments: ["piano"],
    performed: true,
  },
  {
    title: "Fuga in C minor",
    year: 2020,
    genre: "solo",
    scoring: "for Piano",
    instruments: ["piano"],
    performed: false,
  },
  {
    title: "The Night Scape",
    year: 2018,
    genre: "solo",
    scoring: "for Piano",
    instruments: ["piano"],
    performed: false,
  },
  {
    title: "Drinker",
    year: 2015,
    genre: "solo",
    scoring: "for Piano",
    instruments: ["piano"],
    performed: false,
  },
  {
    title: "Piano Sonata No. 1 in C minor",
    year: 2015,
    genre: "solo",
    scoring: "for Piano",
    instruments: ["piano"],
    performed: true,
  },
  {
    title: "What About Today?",
    year: 2014,
    genre: "solo",
    scoring: "for Piano",
    instruments: ["piano"],
    performed: false,
  },
  {
    title: "Twenty",
    year: 2014,
    genre: "solo",
    scoring: "for Piano",
    instruments: ["piano"],
    performed: true,
  },
  {
    title: "The Road at Night",
    year: 2014,
    genre: "solo",
    scoring: "for Piano",
    instruments: ["piano"],
    performed: true,
  },
];

export function worksByGenre(): { genre: Genre; items: Work[] }[] {
  return genreOrder.map((genre) => ({
    genre,
    items: works
      .filter((w) => w.genre === genre)
      .sort((a, b) => b.year - a.year || a.title.localeCompare(b.title)),
  }));
}

export function worksByYear(): { year: number; items: Work[] }[] {
  const years = [...new Set(works.map((w) => w.year))].sort((a, b) => b - a);
  return years.map((year) => ({
    year,
    items: works
      .filter((w) => w.year === year)
      .sort((a, b) => a.title.localeCompare(b.title)),
  }));
}
