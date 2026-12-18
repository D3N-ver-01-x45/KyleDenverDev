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
  kicker: 'Kyle Denver · Daraga, Albay',
  // The last line is drawn in gold
  headline: ['I can make', 'it happen.'],
  overview:
    'I stopped school once. Moving to Bulacan is where I found my footing, and now I study Computer Science at UST-Legazpi. Off the screen, I run with Team Ginishers and spend every December on the line at Mister Donut.',
  more: 'My story',
}

// "About me", shown right under the cover. The longer version lives in chat-worker/me.md for the chatbot.
export const about = {
  kicker: 'About me',
  intro: "I'm Kyle Denver Delos Reyes from Daraga, Albay, a Computer Science student at the University of Santo Tomas – Legazpi.",
  story: [
    'My path was not a straight line. When the pandemic hit after junior high, online senior high did not work for me, and I stopped.',
    'Moving to Sta. Maria, Bulacan changed that. I finished senior high under TVL – Computer Systems Servicing and earned my TESDA NC II, which showed me I could do more than I expected. That is why I chose Computer Science.',
  ],
  taglineTitle: 'What my tagline means',
  tagline: 'I can make it happen, as long as it’s right, possible, and something I can responsibly commit to.',
  taglineNote:
    'Not that everything is possible. When something is reasonable, achievable and right to pursue, I put in the effort to make it happen.',
  approach: [
    { title: 'I document my work', text: 'Clear notes keep information safe, show progress and let others see exactly what was done.' },
    { title: 'I own my commitments', text: 'The work is for the person who depends on it. What was agreed gets delivered.' },
    { title: 'I promise honestly', text: "I find out what's needed and what's possible, say so plainly, then deliver what I committed to." },
  ],
  bringsTitle: 'What I bring',
  brings: [
    'Willing to learn and adapt',
    'Computer Systems Servicing (NC II)',
    'Computer Science, in progress',
    'Structured task documentation',
    'Professional accountability',
    'Reliable, practical delivery',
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
    title: 'Night run with Team Ginishers',
    meta: 'Daraga',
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
