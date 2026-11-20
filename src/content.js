// Everything the site says lives here, so it is easy to edit.
// Source: "Hackathon #01.pdf". Items marked DRAFT were not decided in the PDF. Confirm them before launch.

export const CLUB = 'The R!OT Club'

export const EVENT = {
  name: 'HackKnights 1.0', // DRAFT: name not final in the PDF
  tagline: ['Build.', 'Break.', 'Believe.'],
  line: 'As glowsticks must break, before they glow.',
  summary: 'A 24-hour hackathon for school students in Delhi.',
  dates: { short: '31.10 — 01.11', long: '31 Oct – 1 Nov' },
  city: 'Delhi',
  venue: 'Venue in Delhi, announced soon', // DRAFT
  fee: '₹250',
}

// Links. Leave FORM_URL empty until the registration form is live.
export const FORM_URL = '' // e.g. a Google Form / Tally / Devfolio link
export const CONTACT_EMAIL = 'hello@example.com' // DRAFT: replace with the club's email
export const SOCIALS = [
  { label: 'Instagram', href: '#' }, // DRAFT
  { label: 'LinkedIn', href: '#' }, // DRAFT
]

export const PAGES = [
  { to: '/about', label: 'About', blurb: 'Who we are and why we’re doing this.' },
  { to: '/event', label: 'The Event', blurb: 'Format, schedule, judging and awards.' },
  { to: '/tracks', label: 'Tracks', blurb: 'Five problem spaces. Pick one.' },
  { to: '/get-involved', label: 'Get Involved', blurb: 'Sponsor, mentor, judge or volunteer.' },
  { to: '/faq', label: 'FAQ', blurb: 'Everything else you were going to ask.' },
]

/* ---------- Home ---------- */

export const STATS = [
  { value: 24, label: 'hours of building' },
  { value: 3, label: 'people per team, max' },
  { value: 250, prefix: '₹', label: 'to register' },
]

export const THEME = ['ambition', 'chaos', 'friendship', 'exhaustion', 'obsession', 'possibility']

export const JOURNEY = [
  'Discover',
  'Register',
  'Form a team',
  'Pick a challenge',
  'Show up',
  'Build',
  'Get mentored',
  'Submit',
  'Judging',
  'Awards',
]

/* ---------- About ---------- */

export const ABOUT = {
  title: 'Made by students. For students.',
  sub: 'The R!OT Club is a student-run community from Delhi, building the hackathon we always wanted to go to.',
  statement: 'Talent is everywhere in Delhi’s schools. Opportunity isn’t.',
  principles: [
    { title: 'Open doors', text: 'Real exposure to building, mentors and companies, years before college.' },
    { title: 'Learn by doing', text: 'Workshops and mentors through the night. No lectures, only building.' },
    { title: 'Community first', text: 'Teams formed across schools. Friendships that outlast the weekend.' },
  ],
  different: [
    { title: 'Built for school students', text: 'Most hackathons are for college. This one is yours.' },
    { title: 'Run by people your age', text: 'We know the exam calendar and the nerves, because they’re ours too.' },
    { title: 'Digital, end to end', text: 'QR check-in, online team matching, one-click submission.' },
    { title: 'A path beyond the weekend', text: 'Sessions with companies and routes to real internships.' }, // DRAFT
  ],
}

export const ORGANISERS = ['Anushka', 'Bhumik', 'Rudar', 'Murli']

/* ---------- Event ---------- */

export const SPECS = [
  { label: 'Dates', value: '31 Oct – 1 Nov' },
  { label: 'Duration', value: '24 hours, non-stop' },
  { label: 'Who', value: 'School students' },
  { label: 'Teams', value: 'Solo, duo or three' },
  { label: 'Registration', value: '₹250' },
  { label: 'Where', value: 'Delhi, venue soon' },
]

export const INCLUDED = [
  { title: 'Workshops', text: 'Short, hands-on sessions to get you from idea to demo.' },
  { title: 'Mentors', text: 'Builders and engineers on the floor, all night.' },
  { title: 'Food & fuel', text: 'Meals, snacks and drinks from start to finish.' },
  { title: 'Swag & certificates', text: 'Something to wear. Something for your profile.' },
]

// DRAFT: indicative timings. Hacking runs 11:00 → 11:00.
export const SCHEDULE = [
  {
    day: 'Day 1 · 31 Oct',
    items: [
      ['09:00', 'Check-in'],
      ['10:00', 'Opening ceremony'],
      ['11:00', 'Hacking begins'],
      ['13:00', 'Lunch'],
      ['15:00', 'Workshops'],
      ['18:00', 'Mentor rounds'],
      ['20:30', 'Dinner'],
      ['00:00', 'Midnight check-in'],
    ],
  },
  {
    day: 'Day 2 · 1 Nov',
    items: [
      ['07:30', 'Breakfast'],
      ['09:00', 'Final mentor rounds'],
      ['11:00', 'Submissions close'],
      ['11:30', 'Demos & judging'],
      ['14:00', 'Awards & closing'],
    ],
  },
]

export const JUDGING = [
  { title: 'Idea', text: 'Is the problem real, and is the angle fresh?' },
  { title: 'Execution', text: 'Does it work? How far did you get in 24 hours?' },
  { title: 'Impact', text: 'Who does it help, and how much?' },
  { title: 'Pitch', text: 'Can you make us believe in it in three minutes?' },
]

export const AWARDS = [
  { title: 'Cash prizes', text: 'For the top teams. Prize pool announced soon.' }, // DRAFT
  { title: 'Trophies', text: 'For the winners of each track.' },
  { title: 'Certificates', text: 'For everyone who ships.' },
]

/* ---------- Tracks (DRAFT: not defined in the PDF) ---------- */

export const TRACKS = [
  {
    name: 'Learn',
    area: 'Education & literacy',
    line: 'Make learning stick, for students like you.',
    examples: ['A revision tool that actually works', 'Peer tutoring across schools'],
  },
  {
    name: 'City',
    area: 'Civic tech for Delhi',
    line: 'Fix one thing about living in Delhi.',
    examples: ['Air-quality alerts for your block', 'Smarter last-mile commutes'],
  },
  {
    name: 'Health',
    area: 'Health & wellbeing',
    line: 'Look after minds and bodies, not just marks.',
    examples: ['An exam-stress check-in', 'First-aid help, offline'],
  },
  {
    name: 'Planet',
    area: 'Climate & sustainability',
    line: 'Waste less. Breathe easier.',
    examples: ['Sorting waste at school', 'Tracking energy at home'],
  },
  {
    name: 'Open',
    area: 'Open innovation',
    line: 'Anything that refuses to sleep.',
    examples: ['Games, tools, hardware', 'Whatever you can’t stop thinking about'],
  },
]

/* ---------- Get involved ---------- */

export const WAYS = [
  {
    title: 'Sponsor',
    text: 'Put your brand in front of Delhi’s most driven students. Title, cash and in-kind partnerships.',
    subject: 'Sponsorship',
  },
  {
    title: 'School ambassador',
    text: 'Bring your school. Rally your classmates, lead your chapter, earn rewards.',
    subject: 'School ambassador',
  },
  {
    title: 'Mentor or judge',
    text: 'Give a few hours. Shape someone’s first real build.',
    subject: 'Mentor / judge',
  },
  {
    title: 'Volunteer',
    text: 'Join the crew that keeps the night running.',
    subject: 'Volunteering',
  },
]

export const PERKS = [
  { title: 'Stage time', text: 'Host a session or talk in front of every participant.' },
  { title: 'Brand presence', text: 'On stage, on merch, across our socials and recap.' },
  { title: 'Talent', text: 'Meet builders early. Offer internships to the best.' },
  { title: 'Sampling', text: 'Get your product into every attendee’s hands.' },
]

export const IN_KIND = [
  'Food',
  'Drinks',
  'Venue',
  'Merch',
  'Printing',
  'Cloud credits',
  'API credits',
  'Prizes',
  'Wi-Fi',
  'Photography',
]

/* ---------- FAQ ---------- */

export const FAQ = [
  {
    q: 'Who can take part?',
    a: 'Any school student. Most of our community is from schools across Delhi-NCR.',
  },
  {
    q: 'Do I need to know how to code?',
    a: 'No. Teams need designers, thinkers and pitchers too. Workshops and mentors will help you build.',
  },
  { q: 'How big can my team be?', a: 'Come solo, as a duo, or as a team of three.' },
  {
    q: 'I don’t have a team.',
    a: 'That’s fine. We run team matching before the event, so you’ll meet people who fit.',
  },
  { q: 'How much does it cost?', a: 'Registration is ₹250. Food, workshops and mentoring are included.' },
  {
    q: 'Is it overnight? Is it safe?',
    a: 'Yes, it runs for 24 hours. The venue is supervised, with security and medical support on site.',
  },
  {
    q: 'Do I need permission from a parent?',
    a: 'Yes. Participants under 18 need a signed consent form, which we’ll send after you register.', // DRAFT
  },
  {
    q: 'What should I bring?',
    a: 'Laptop, charger, school ID, a water bottle, and something warm for the night.',
  },
  {
    q: 'What do I get?',
    a: 'Mentoring, a certificate, swag, a new team of friends, and a shot at the prizes.',
  },
  { q: 'Where is it?', a: 'In Delhi. We’ll announce the venue soon.' },
]

/* ---------- Register ---------- */

export const STEPS = [
  { title: 'Register', text: 'Fill in the form and pay ₹250.' },
  { title: 'Find your team', text: 'Bring your own, or get matched with others.' },
  { title: 'Pick a track', text: 'Choose the problem you want to solve.' },
  { title: 'Show up', text: 'Bring your laptop on 31 October. We’ll handle the rest.' },
]

// Glowstick light (used by GSAP, clean physical light, not overblown AI fog)
export const GLOW = '0 0 10px rgba(0, 255, 163, 0.85), 0 0 22px rgba(0, 255, 163, 0.3)'
