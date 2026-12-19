// ============================================================
//  LIFE PAGE CONTENT. Edit text here, no code.
//
//  The Life side is a cover, an About me section, and the album:
//  one deck of photo cards you swipe left or right.
//
//  Photos go in public/images/life/. Only post what you're OK being public.
// ============================================================

export const cover = {
  photo: 'images/life/kyle-cover.png',
  photoAlt: 'Kyle in a red cap and black tee, arms crossed',
  issue: ['Vol. 1 · 2026', 'The Life Issue', 'Legazpi, Albay'],
  kicker: 'Daraga, Albay',
  headline: ['Kyle Denver', 'Delos Reyes'],
  overview: 'Life outside tech — running, December shifts, and things worth keeping.',
  more: 'My story',
}

// "About me", shown right under the cover. The longer version lives in chat-worker/me.md for the chatbot.
// "About me", shown right under the cover. Résumé credentials stay on the Dev side.
export const about = {
  kicker: 'About me',
  paragraphs: [
    "I'm Kyle Denver Delos Reyes, a 3rd-year Computer Science student at the University of Santo Tomas – Legazpi, from Daraga, Albay.",
    "My path wasn't a straight line. When the 2020 lockdowns hit, online senior high didn't work for me, so I stopped. Moving to Sta. Maria, Bulacan gave me a fresh start—I finished senior high under TVL – Computer Systems Servicing and earned my TESDA NC II, which pushed me to come home and pursue CS.",
    'Outside of school and coding, I run long distances just for fun, and every December I take a seasonal job as a production worker at Mister Donut.',
  ],
  approach: [
    {
      title: 'I write things down.',
      text: "I keep clear notes on what I build so anyone taking over doesn't have to guess how it works.",
    },
    {
      title: "Built for what's needed.",
      text: 'I focus on making sure the project actually solves the problem for the people using it.',
    },
    {
      title: 'Keep it realistic.',
      text: "I'm upfront about what I can build and how long it takes, then I get it done.",
    },
  ],
}

export const album = {
  kicker: 'The album',
  title: 'Off the screen',
  hint: 'Swipe the card left or right.',
}

// One deck of cards. Each card: src, alt, title, meta (place · date), credit, link {label, url}
// Order here = the order in the deck.
export const cards = [
  {
    src: 'images/life/vista-running.jpg',
    alt: 'Kyle running at night in a Team Ginishers singlet, bib 21055',
    title: 'Vista de Legazpi Half Marathon',
    meta: 'Legazpi City · 6 Dec 2026',
    credit: 'Photo: Runurse Photography',
  },
  {
    src: 'images/life/vista-medal.jpg',
    alt: 'Kyle wearing his finisher medal at the Vista de Legazpi Half Marathon',
    title: 'Finisher medal, 21.1 km',
    meta: 'Vista de Legazpi · 6 Dec 2026',
  },
  {
    src: 'images/life/psa-stat-dash.jpg',
    alt: 'Kyle holding his Stat Dash 2026 first place certificate at the PSA office',
    title: '1st place, Stat Dash 2026',
    meta: 'PSA Albay · Oct 2026',
  },
  {
    src: 'images/life/group-run-daraga.jpg',
    alt: 'Large group of runners under a green arch in front of the Daraga municipal hall',
    title: 'Night run in Daraga',
    meta: 'Group night run',
  },
  {
    src: 'images/life/group-run-legazpi.jpg',
    alt: 'Group of runners posing at a monument in Legazpi at dawn',
    title: 'Morning group run',
    meta: 'Legazpi City',
  },
  {
    src: 'images/life/longest-run-poster.jpg',
    alt: 'Map flyover of a 42.6 km run around Legazpi and Daraga',
    title: '42.6 km, my longest run',
    meta: 'Legazpi–Daraga loop · 450 m climbed',
    link: { label: 'Watch the flyover', url: 'images/life/longest-run-flyover.mp4' },
  },
  {
    src: 'images/life/strava-local-legend.jpg',
    alt: 'Strava segment card: BIA Lap2, 52 efforts, 0.9 km',
    title: 'Local Legend, BIA Lap2',
    meta: 'Strava · 52 efforts in 90 days',
  },
  {
    src: 'images/life/museum-arch-window.jpg',
    alt: 'Kyle sitting by an arched window under a chandelier',
    title: 'By the arched window',
    meta: 'Museum day',
  },
  {
    src: 'images/life/museum-spoliarium.jpg',
    alt: 'Kyle beside the Spoliarium painting',
    title: 'Beside Juan Luna’s Spoliarium',
    meta: 'Museum day',
  },
  {
    src: 'images/life/museum-painting.jpg',
    alt: 'Kyle in front of an abstract painting',
    title: 'In front of an abstract painting',
    meta: 'Museum day',
  },
]

export const links = [
  ['Strava', 'https://www.strava.com/athletes/172794342'],
  ['Facebook', 'https://www.facebook.com/share/1GE7BhPBGT/'],
]
