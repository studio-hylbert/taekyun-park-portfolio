export type Video = {
  /** YouTube video id. */
  id: string;
  /** English title, matched to the catalogue entry in `works.ts` where one exists. */
  title: string;
  /** Scoring or movement, shown under the title. */
  detail?: string;
  /** Korean title as published on the channel. */
  titleKo?: string;
  /** Year of the work, not of the upload. */
  year: number;
  duration: string;
  /**
   * Highest-resolution 16:9 still YouTube holds for this video. `maxresdefault`
   * is a true 1280x720 frame; `sddefault` is 640x480 with letterbox bars that
   * object-cover crops back to the 16:9 content area. Not every upload has a
   * maxres still, so the variant is recorded per video rather than assumed.
   */
  thumb: "maxresdefault" | "sddefault";
  /** Extra context that is not part of the work's title. */
  note?: string;
};

export const channelUrl = "https://www.youtube.com/@com-taekyun_park";

/** Newest first. */
export const videos: Video[] = [
  {
    id: "YAOgeY1OCoM",
    title: "Mass",
    detail: "IV. Sanctus, for a cappella",
    titleKo: "미사 중 4번 상투스",
    year: 2025,
    duration: "3:38",
    thumb: "maxresdefault",
  },
  {
    id: "VlqZQNRDsyk",
    title: "Mass",
    detail: "I. Kyrie, for a cappella",
    titleKo: "미사 중 1번 키리에",
    year: 2025,
    duration: "5:04",
    thumb: "maxresdefault",
  },
  {
    id: "UekjUBn564Q",
    title: "From Everest to the Pacific Ocean",
    detail: "for Piano",
    titleKo: "에베레스트로부터 태평양까지",
    year: 2025,
    duration: "8:51",
    thumb: "maxresdefault",
  },
  {
    id: "-xJi5hVaRYQ",
    title: "A Small Sailboat on Serene Sea",
    detail: "for Orchestra",
    titleKo: "오케스트라를 위한 잔잔한 바다 위의 작은 돛단배",
    year: 2024,
    duration: "10:20",
    thumb: "maxresdefault",
  },
  {
    id: "r5zRlIyD7IQ",
    title: "Journey to the Inner Universe with Voyager 1",
    detail: "for Violin, Viola, Cello, and Double Bass",
    titleKo: "보이저 1호와 함께하는 내면의 우주로의 여정",
    year: 2024,
    duration: "9:06",
    thumb: "maxresdefault",
  },
  {
    id: "rmqV5e29NQQ",
    title: "Pieces of Imperfect Emotions",
    detail: "for Flute and Piano",
    titleKo: "플룻과 피아노를 위한 «불완전한 감정들의 조각들»",
    year: 2024,
    duration: "7:36",
    thumb: "maxresdefault",
  },
  {
    id: "M5gJUQ4k0Jk",
    title: "Pieces of Imperfect Emotions",
    detail: "for Flute and Piano",
    note: "Painting collaboration with Joonha Han",
    year: 2024,
    duration: "7:34",
    thumb: "maxresdefault",
  },
  {
    id: "zctB5PVwBHM",
    title: "A Strange Story",
    detail: "for Orchestra",
    note: "Scored to video",
    titleKo: "«기묘한 이야기», 영상음악",
    year: 2023,
    duration: "4:03",
    thumb: "maxresdefault",
  },
  {
    id: "dhhV8uaJAuE",
    title: "Csárdás",
    detail: "for Saxophone Quintet",
    titleKo: "색소폰 5중주 «Csárdás»",
    year: 2019,
    duration: "7:37",
    thumb: "maxresdefault",
  },
  {
    id: "YzUy2Fvg9Xg",
    title: "I Will",
    detail: "for Soprano, Alto, Tenor, Bass, and Piano",
    titleKo: "합창을 위한 «내가 너를»",
    year: 2019,
    duration: "6:59",
    thumb: "maxresdefault",
  },
  {
    id: "wpuUmRdHdzM",
    title: "Faraway I Pray",
    detail: "for Chorus and Piano",
    titleKo: "합창을 위한 «멀리서 빈다..»",
    year: 2019,
    duration: "5:28",
    thumb: "maxresdefault",
  },
  {
    id: "n5tuGZP0Erk",
    title: "Love",
    detail: "for Three Tenors and Piano",
    titleKo: "3명의 테너를 위한 «사랑»",
    year: 2018,
    duration: "5:45",
    thumb: "sddefault",
  },
];

export function thumbUrl(video: Video): string {
  return `https://i.ytimg.com/vi/${video.id}/${video.thumb}.jpg`;
}

export function watchUrl(video: Video): string {
  return `https://www.youtube.com/watch?v=${video.id}`;
}

/** Privacy-preserving embed host; no cookie is set until playback begins. */
export function embedUrl(video: Video): string {
  return `https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0`;
}
