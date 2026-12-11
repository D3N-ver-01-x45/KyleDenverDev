// ============================================================
//  LIFE PAGE CONTENT — Wikipedia-style. Edit text here, no code.
//
//  Mini markup you can use inside any text:
//    [[Legazpi, Albay|Legazpi]]   → link to that Wikipedia article (label after |)
//    [https://site.com label]     → normal outside link
//    {{ref:strava}}               → a citation [1] pointing to `references` below
//
//  Photos go in public/images/life/. Only post what you're OK being public.
// ============================================================

export const article = {
  title: 'Kyle Denver Delos Reyes',
  shortDescription: 'Filipino computer science student, developer and amateur runner',
  lead: [
    "'''Kyle Denver L. Delos Reyes''' is a Filipino computer science student, web developer and amateur runner from [[Albay]], Philippines. He studies at the [[University of Santo Tomas–Legazpi]] and spends much of his time away from the keyboard outdoors, running the roads of [[Legazpi, Albay|Legazpi]] and [[Daraga]].{{ref:strava}}",
    'He won first place in the male category of the Stat Dash 2026 Virtual Run{{ref:statdash}} and finished the Vista de Legazpi Half Marathon in December 2026.{{ref:vista}}',
  ],
}

export const infobox = {
  image: 'images/life/vista-medal.jpg',
  imageAlt: 'Kyle wearing his finisher medal at the Vista de Legazpi Half Marathon',
  caption: 'Delos Reyes at the Vista de Legazpi Half Marathon, December 2026',
  rows: [
    ['Nationality', 'Filipino'],
    ['Home province', '[[Albay]], Philippines'],
    ['Education', '[[University of Santo Tomas–Legazpi]] (BS Computer Science, ongoing)'],
    ['Occupation', 'Student, web developer'],
    ['Known for', 'Building things that work; long, slow runs'],
    ['Running team', 'Team Ginishers Multisports'],
    ['Organizations', 'College Red Cross Youth Council ([[Philippine Red Cross|Red Cross Youth]]), former president'],
    ['Longest run', '42.6 km{{ref:flyover}}'],
    ['Strava', '[https://www.strava.com/athletes/172794342 Kyle Denver Delos Reyes]'],
    ['Website', '[#/ Dev side of this site]'],
  ],
}

// Each section: id (for the contents box), title, paragraphs, optional `sub`, `table`, `figure`
export const sections = [
  {
    id: 'education',
    title: 'Early life and education',
    paragraphs: [
      'Delos Reyes grew up in Albay. He took the TVL – ICT strand in senior high school at Sta. Maria National High School, graduating with honors, and is now a third-year Bachelor of Science in Computer Science student at the [[University of Santo Tomas–Legazpi]].',
      'In college he served as president of the BUJMRIGD College Red Cross Youth Council, part of the youth arm of the [[Philippine Red Cross]].',
    ],
  },
  {
    id: 'running',
    title: 'Running',
    paragraphs: [
      'Running became a big part of Delos Reyes\'s life as he worked on his fitness. He says the goal is not to become an elite athlete, but to stay physically capable and keep showing up. He trains with Team Ginishers Multisports and joins morning group runs around Legazpi.',
    ],
    sub: [
      {
        id: 'longest-run',
        title: 'Longest run',
        paragraphs: [
          'His longest recorded run is a 42.6 km effort he logged on [[Strava]] as "Ultra break in", a loop through Legazpi and Daraga with about 450 m of elevation gain at an average pace of 12:05 per km.{{ref:flyover}}',
        ],
        video: {
          src: 'images/life/longest-run-flyover.mp4',
          poster: 'images/life/longest-run-poster.jpg',
          caption: 'Strava flyover of the 42.6 km "Ultra break in" run around Legazpi and Daraga',
        },
      },
      {
        id: 'local-legend',
        title: 'Strava Local Legend',
        paragraphs: [
          'Delos Reyes holds the Local Legend title on the BIA Lap2 segment, a 0.9 km stretch of BIA Road, after completing 52 efforts on it within 90 days, the most of any athlete in that period.{{ref:legend}}',
        ],
        figure: {
          src: 'images/life/strava-local-legend.jpg',
          alt: 'Strava segment card: BIA Lap2, 52 efforts, 0.9 km',
          caption: 'The BIA Lap2 segment: 52 efforts, 0.9 km',
        },
      },
    ],
    table: {
      id: 'events',
      title: 'Events',
      columns: ['Event', 'Date', 'Location', 'Result'],
      rows: [
        [
          'Stat Dash 2026 Virtual Run ([[Philippine Statistics Authority]] – Albay)',
          'October 2026',
          'Legazpi City (virtual)',
          '1st place, male category{{ref:statdash}}',
        ],
        [
          'Vista de Legazpi Half Marathon',
          '6 December 2026',
          '[[Legazpi, Albay|Legazpi City]]',
          'Finisher (bib 21055){{ref:vista}}',
        ],
      ],
    },
  },
  {
    id: 'personal-life',
    title: 'Personal life',
    paragraphs: [
      'Outside of code, Delos Reyes loves the outdoors. He has described 2026 as a turning point: he once enjoyed nightlife, but chose to put his physical and mental health first. In his words, growing up meant realizing "it\'s not only me this time", and that becoming a better person is something he does for his family and loved ones.',
    ],
  },
]

export const gallery = [
  {
    src: 'images/life/vista-running.jpg',
    alt: 'Kyle running at night in a Team Ginishers singlet, bib 21055',
    caption: 'On the course at the Vista de Legazpi Half Marathon. Photo: Runurse Photography',
  },
  {
    src: 'images/life/psa-stat-dash.jpg',
    alt: 'Kyle holding his Stat Dash 2026 first place certificate at the PSA office',
    caption: 'Receiving the Stat Dash 2026 first place certificate at the PSA Albay office',
  },
  {
    src: 'images/life/group-run-legazpi.jpg',
    alt: 'Group of runners posing at a monument in Legazpi at dawn',
    caption: 'Morning group run in Legazpi City',
  },
  {
    src: 'images/life/group-run-daraga.jpg',
    alt: 'Large group of runners under a green arch in front of the Daraga municipal hall',
    caption: 'With Team Ginishers Multisports at a night run in Daraga',
  },
]

// Citations. Order here = the numbers [1], [2], ...
export const references = [
  { id: 'strava', text: 'Kyle Denver Delos Reyes, athlete profile.', source: 'Strava', url: 'https://www.strava.com/athletes/172794342' },
  { id: 'statdash', text: 'Certificate of Recognition, 1st Place (Male Category), Stat Dash 2026 Virtual Run. Dated 28 October 2026, Legazpi City.', source: 'Philippine Statistics Authority – Albay', url: 'images/life/psa-stat-dash.jpg' },
  { id: 'vista', text: 'Vista de Legazpi Half Marathon, 6 December 2026. Event photos by Ninox Shots and Runurse Photography.', source: 'Run:Coco All Sports Management', url: 'images/life/vista-medal.jpg' },
  { id: 'flyover', text: '"Ultra break in": 42.6 km, 450 m elevation, 12:05/km average pace. Activity flyover.', source: 'Strava', url: 'images/life/longest-run-flyover.mp4' },
  { id: 'legend', text: 'Local Legend notification for segment BIA Lap2 (0.9 km), 52 efforts in the past 90 days.', source: 'Strava', url: 'images/life/strava-local-legend.jpg' },
]

export const externalLinks = [
  ['Strava profile', 'https://www.strava.com/athletes/172794342'],
  ['Facebook', 'https://www.facebook.com/share/1GE7BhPBGT/'],
  ['GitHub', 'https://github.com/D3N-ver-01-x45'],
]
