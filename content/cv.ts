export type CvEntry = {
  period: string;
  title: string;
  detail?: string;
};

export type CvSection = {
  heading: string;
  groups: { subheading?: string; entries: CvEntry[] }[];
};

export const cv: CvSection[] = [
  {
    heading: "Education",
    groups: [
      {
        entries: [
          {
            period: "2026 –",
            title: "Master of Music in Music Theory and Composition",
            detail: "New England Conservatory, Boston (from September 2026)",
          },
          {
            period: "2020",
            title: "Bachelor of Music in Music Composition",
            detail: "Kyungsung University, South Korea (August)",
          },
        ],
      },
    ],
  },
  {
    heading: "Honors and Scholarships",
    groups: [
      {
        entries: [
          {
            period: "2014",
            title: "Entrance Exam Excellence Scholarship for Practical Skills",
            detail: "Kyungsung University",
          },
        ],
      },
    ],
  },
  {
    heading: "Awards",
    groups: [
      {
        subheading: "Composition",
        entries: [
          {
            period: "2024",
            title: "Absolute First Prize",
            detail: "UK International Music Competition",
          },
          {
            period: "2024",
            title: "First Prize",
            detail:
              "UK International Music Competition, Professional (No Age Limit) Composition",
          },
          {
            period: "2024",
            title: "Second Prize",
            detail: "Vivaldi International Music Competition",
          },
          {
            period: "2023",
            title: "Absolute First Prize",
            detail: "Van Bach International Music Competition",
          },
        ],
      },
    ],
  },
  {
    heading: "Private Lessons",
    groups: [
      {
        subheading: "Composition",
        entries: [
          { period: "2024 – 2025", title: "Prof. Back Ho Cha", detail: "Ilakjang Music Institute" },
          { period: "2018 – 2020", title: "Prof. Jonguk Kim", detail: "Kyungsung University" },
          { period: "2014 – 2016", title: "Prof. Sungnam Yang", detail: "Kyungsung University" },
          { period: "2011 – 2014", title: "Ms. Yejin Kang", detail: "Private instruction" },
        ],
      },
      {
        subheading: "Violin",
        entries: [{ period: "2023 – Present", title: "Ms. Sohee You", detail: "Private instruction" }],
      },
      {
        subheading: "Saxophone",
        entries: [{ period: "2014 – 2016", title: "Mr. Jabin Maeng", detail: "Private instruction" }],
      },
    ],
  },
  {
    heading: "Ensemble Experience",
    groups: [
      {
        subheading: "Chorus",
        entries: [
          {
            period: "2019 – Present",
            title: "Member, Chorus of Busan-jin Church",
            detail: "South Korea",
          },
          { period: "2014 – 2020", title: "Member, Kyungsung Chorus", detail: "South Korea" },
          {
            period: "2019",
            title: "Adieu 2019! Year-End Concert",
            detail: "Gyeongsang Philharmonic Orchestra, South Korea",
          },
          {
            period: "2019",
            title: "Planned Performance “Rigoberto”",
            detail: "Busan Opera Week, South Korea",
          },
          {
            period: "2014 – 2019",
            title: "Kyungsung University Choir Annual Concert",
            detail: "2014, 2015, 2018, 2019",
          },
        ],
      },
      {
        subheading: "Army Band",
        entries: [
          {
            period: "2016 – 2018",
            title: "26th Division Army Band",
            detail: "Republic of Korea",
          },
        ],
      },
    ],
  },
  {
    heading: "Other Experience",
    groups: [
      {
        entries: [
          { period: "2025 – Present", title: "Music Teacher", detail: "Vocal Factory" },
          { period: "2025", title: "Music Teacher", detail: "Dinga Lounge" },
          { period: "2022 – Present", title: "Member", detail: "Busan Video Music Association" },
          {
            period: "2023 – 2024",
            title: "Music Director",
            detail: "Busan-jin Church Charity Concert",
          },
          {
            period: "2015",
            title: "Participant, “Jam” Choir Club Charity Concert",
            detail: "University Association, Busan",
          },
        ],
      },
    ],
  },
  {
    heading: "Festivals",
    groups: [
      {
        entries: [
          {
            period: "2014",
            title: "Participant, 24th Daegu International Contemporary Music Festival",
          },
        ],
      },
    ],
  },
];
