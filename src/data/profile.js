// ============================================================
//  ALL YOUR CONTENT LIVES HERE.
//  Edit this file to update the site — no layout code needed.
//  Rule: only add claims you can prove (a link, a PDF, a photo).
//  Empty "" values are hidden automatically.
// ============================================================

export const profile = {
  name: 'Kyle Denver Delos Reyes',
  shortName: 'Kyle Denver',
  label: 'kyle denver delos reyes — bscs, ust-legazpi',
  headline: ['I can', 'make it happen.'],
   headlineRotate: ['build it.', 'do it.', 'learn it.'],
  bio: '3rd-year Computer Science student in Albay, PH. I build with Laravel, React and Python, and I use AI to work faster while still reading, testing and debugging every line.',
  photo: 'images/profile.jpg',
  // Split on purpose so spam bots can't read it from the code.
  email: ['denverz0045', 'gmail.com'],
  codingSince: 2022,
  githubUser: 'D3N-ver-01-x45',
  links: {
    github: 'https://github.com/D3N-ver-01-x45',
    linkedin: '', // paste your LinkedIn profile URL — the link appears automatically
    resume: '', // e.g. 'files/resume.pdf' after you add an updated public resume
  },
}

// Little "album" beside your photo
export const languages = [
  { id: 'php', label: 'PHP' },
  { id: 'java', label: 'Java' },
  { id: 'python', label: 'Python' },
  { id: 'cpp', label: 'C++' },
]

// image: put screenshots in public/images/projects/ (missing ones show a placeholder)
// links: [{ label: 'GitHub', url: 'https://github.com/...' }, { label: 'Live demo', url: '...' }]
export const projects = [
  {
    title: 'School Clinic Management System',
    tag: 'Laravel · MySQL · Capstone',
    description:
      'RFID student check-in, role-based access for admin, nurse and clerk, and document requests for the campus clinic.',
    image: 'images/projects/clinic.png',
    links: [],
  },
  {
    title: 'Five Stitches Online Shop',
    tag: 'Laravel · GCash checkout',
    description:
      'Storefront for a handmade crochet business — products and inventory, a sales dashboard and a GCash checkout flow.',
    image: 'images/projects/five-stitches.png',
    links: [{ label: 'GitHub', url: 'https://github.com/D3N-ver-01-x45/five-stitches' }],
  },
  {
    title: 'CSC Reviewer',
    tag: 'React · Vite · Study tool',
    description:
      'A visual, step-by-step reviewer for the Philippine Civil Service Exam: a 4-week daily plan, animated lessons for work problems, a mistakes deck and a timed mock exam. Questions are generated fresh each time.',
    image: 'images/projects/csc-reviewer.png',
    links: [
      { label: 'Live site', url: 'https://d3n-ver-01-x45.github.io/csc-reviewer/' },
      { label: 'GitHub', url: 'https://github.com/D3N-ver-01-x45/csc-reviewer' },
    ],
  },
  {
    title: 'Rage – Self Tracker',
    tag: 'Kotlin · Jetpack Compose · Android',
    description:
      'An offline Android fitness tracker: a GitHub-style training heatmap with streaks, a PR log with estimated 1RM charts, and a calorie log with a daily target. Locked behind fingerprint or PIN, data encrypted on the phone, no internet permission and no login.',
    links: [{ label: 'GitHub', url: 'https://github.com/D3N-ver-01-x45/rage' }],
  },
]

export const stack = [
  { id: 'java', label: 'Java' },
  { id: 'php', label: 'PHP' },
  { id: 'laravel', label: 'Laravel' },
  { id: 'python', label: 'Python' },
  { id: 'javascript', label: 'JavaScript' },
  { id: 'react', label: 'React' },
  { id: 'tailwind', label: 'Tailwind CSS' },
  { id: 'kotlin', label: 'Kotlin' },
  { id: 'mysql', label: 'MySQL' },
  { id: 'git', label: 'Git' },
  { id: 'linux', label: 'Linux' },
]

export const tools = [
  { id: 'claude', label: 'Claude' },
  { id: 'gemini', label: 'Gemini' },
  { id: 'office', label: 'Microsoft Office' },
  { id: 'git', label: 'Git' },
  { id: 'github', label: 'GitHub' },
]
export const toolsNote =
  'AI helps me learn and build faster. I still read, test and debug every line before it ships.'

export const linuxSkills = ['bash', 'apt', 'git', 'ssh', 'grep', 'chmod', 'nvm']

// Shown by the `neofetch` command in the terminal
export const neofetch = [
  ['os', 'Linux Mint'],
  ['shell', 'bash'],
  ['editor', 'VS Code'],
  ['stack', 'Laravel · React · Python'],
]

// date: 'YYYY-MM'   category: used by the filter buttons   file: in public/certificates/
export const certificates = [
  {
    title: 'Data Analysis Essentials',
    issuer: 'CompTIA',
    date: '2026-07',
    category: 'Data',
    logo: 'C',
    file: 'certificates/comptia-data-analysis.pdf',
  },
  {
    title: 'Setting Up Computer Servers',
    issuer: 'TESDA Online Program',
    date: '2023-03',
    category: 'Systems',
    logo: 'T',
    file: 'certificates/tesda-computer-servers.pdf',
  },
  {
    title: 'Introduction to CSS',
    issuer: 'TESDA Online Program',
    date: '2022-10',
    category: 'Web',
    logo: 'T',
    file: 'certificates/tesda-intro-css.pdf',
  },
  {
    title: 'Installing and Configuring Computer Systems',
    issuer: 'TESDA Online Program',
    date: '2022-10',
    category: 'Systems',
    logo: 'T',
    file: 'certificates/tesda-computer-systems.pdf',
  },
]

export const education = [
  { years: '3rd year', school: 'University of Santo Tomas – Legazpi', detail: 'BS Computer Science' },
  { years: '2021 — 2022', school: 'Sta. Maria National High School', detail: 'Senior High · TVL – ICT · With Honors' },
  { years: '2016 — 2020', school: 'Bascaran National High School', detail: 'Junior High School' },
]

export const contact = {
  heading: "Let's build something.",
  text: 'Have a project, an internship or just a question? Email is the fastest way to reach me.',
}

// ---- AI chat (front-end only; the Gemini key never lives here) ----
export const chat = {
  greeting:
    "Hi! I'm the AI version of Kyle — I answer from my portfolio. Ask me about my projects, skills, or what I'm learning right now.",
  suggestions: ['What are you learning now?', "What's your stack?", 'Tell me about your capstone'],
}
