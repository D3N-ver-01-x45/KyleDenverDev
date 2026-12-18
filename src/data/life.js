// ============================================================
//  LIFE PAGE CONTENT. Edit text here, no code.
//
//  The Life side is a cover + a short overview + the album.
//  The album is a set of decks; each deck is a stack of cards.
//  Every card: a photo on the front, the story on the back.
//
//  Photos go in public/images/life/. Only post what you're OK being public.
// ============================================================

export const cover = {
  photo: 'images/life/kyle-cover.png',
  photoAlt: 'Kyle in a red cap and black tee, arms crossed',
  issue: ['Vol. 1 · 2026', 'The Life Issue', 'Legazpi, Albay'],
  kicker: 'The life side',
  // The last line is drawn in gold
  headline: ['Built on code.', 'Tested on', 'the road.'],
  overview:
    'Outside of code, I run, mostly with Team Ginishers around Legazpi and Daraga. Every December, I also work part-time as a production worker at Mister Donut. The rest is in the album.',
}

export const album = {
  kicker: 'The album',
  title: 'Off the screen',
  hint: 'Tap a deck to deal it out. Tap a card to flip it.',
}

// Each deck: id, name, note (one line under the deck), cards[]
// Each card: src, alt, title, meta (place · date), detail, credit, link {label, url}, video (mp4 path)
export const decks = [
  {
    id: 'races',
    name: 'Races',
    note: 'Race days and a podium',
    cards: [
      {
        src: 'images/life/vista-running.jpg',
        alt: 'Kyle running at night in a Team Ginishers singlet, bib 21055',
        title: 'Vista de Legazpi Half Marathon',
        meta: 'Legazpi City · 6 Dec 2026',
        detail: '21.1 km on the night course, bib 21055.',
        credit: 'Photo: Runurse Photography',
      },
      {
        src: 'images/life/vista-medal.jpg',
        alt: 'Kyle wearing his finisher medal at the Vista de Legazpi Half Marathon',
        title: 'Finisher medal',
        meta: 'Vista de Legazpi · 6 Dec 2026',
        detail: 'Half marathon done.',
      },
      {
        src: 'images/life/psa-stat-dash.jpg',
        alt: 'Kyle holding his Stat Dash 2026 first place certificate at the PSA office',
        title: '1st place, Stat Dash 2026',
        meta: 'PSA Albay · Oct 2026',
        detail: 'Virtual run, male category. Picking up the certificate at the PSA Albay office.',
      },
    ],
  },
  {
    id: 'team',
    name: 'Team Ginishers',
    note: 'Group runs with the team',
    cards: [
      {
        src: 'images/life/group-run-daraga.jpg',
        alt: 'Large group of runners under a green arch in front of the Daraga municipal hall',
        title: 'Night run in Daraga',
        meta: 'Daraga municipal hall',
        detail: 'With Team Ginishers Multisports.',
      },
      {
        src: 'images/life/group-run-legazpi.jpg',
        alt: 'Group of runners posing at a monument in Legazpi at dawn',
        title: 'Morning group run',
        meta: 'Legazpi City',
        detail: 'Team Ginishers at dawn.',
      },
    ],
  },
  {
    id: 'long-runs',
    name: 'Long runs',
    note: 'The far ones, on Strava',
    cards: [
      {
        src: 'images/life/longest-run-poster.jpg',
        alt: 'Map flyover of a 42.6 km run around Legazpi and Daraga',
        title: '42.6 km “Ultra break in”',
        meta: 'Legazpi–Daraga loop',
        detail: '450 m climbed at 12:05 per km. My longest run so far.',
        video: 'images/life/longest-run-flyover.mp4',
        link: { label: 'Watch the flyover', url: 'images/life/longest-run-flyover.mp4' },
      },
      {
        src: 'images/life/strava-local-legend.jpg',
        alt: 'Strava segment card: BIA Lap2, 52 efforts, 0.9 km',
        title: 'Local Legend, BIA Lap2',
        meta: 'Strava · past 90 days',
        detail: '52 efforts on a 0.9 km stretch of BIA Road, the most of anyone.',
        link: { label: 'My Strava', url: 'https://www.strava.com/athletes/172794342' },
      },
    ],
  },
  {
    id: 'museum',
    name: 'Museum day',
    note: 'A day with the paintings',
    cards: [
      {
        src: 'images/life/museum-arch-window.jpg',
        alt: 'Kyle sitting by an arched window under a chandelier',
        title: 'By the arched window',
        meta: 'Museum day',
      },
      {
        src: 'images/life/museum-spoliarium.jpg',
        alt: 'Kyle beside the Spoliarium painting',
        title: 'Beside the Spoliarium',
        meta: 'Museum day',
        detail: 'Juan Luna’s 1884 painting, up close.',
      },
      {
        src: 'images/life/museum-painting.jpg',
        alt: 'Kyle in front of an abstract painting',
        title: 'In front of an abstract painting',
        meta: 'Museum day',
      },
    ],
  },
]

export const links = [
  ['Strava', 'https://www.strava.com/athletes/172794342'],
  ['Facebook', 'https://www.facebook.com/share/1GE7BhPBGT/'],
]
