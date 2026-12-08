/**
 * ZENITH '26 — central content source.
 *
 * PROVENANCE
 * `official`          — taken from the supplied ZENITH '26 poster / brand assets.
 * `previous-edition`  — carried over from the ZENITH '25 website as mock content.
 *
 * Before launch, replace every `previous-edition` block with confirmed '26 details
 * and set `registration.url` / `problemStatements.url` once they are live.
 * The UI reads the `provisional` flags below to label those blocks honestly.
 */

export const event = {
  name: 'ZENITH',
  edition: "'26",
  year: '2026',
  theme: 'The AI Voyage',
  kind: 'National-level hackathon',
  organiser: 'SCOPE Club',
  organiserFull: 'SCOPE Club — School of Programming Excellence',
  institution: 'MLR Institute of Technology',
  institutionShort: 'MLRIT',
  city: 'Hyderabad',
  venue: 'MLR Institute of Technology, Dundigal, Hyderabad',
  // official — ZENITH '26 poster
  dates: {
    display: '17 — 19 Dec 2026',
    compact: '17—19 DEC ’26',
    startISO: '2026-12-17T09:00:00+05:30',
  },
  format: '2-day national hackathon + AWS Student Community Day',
  prizePool: '₹1.5 Lakh',
  fee: 'Free (Phase 1)',
  collaborator: 'AWS Student Builder Group at MLRIT',
  stats: [
    { value: '03', label: 'Days' },
    { value: '03', label: 'Tracks' },
    { value: '24', label: 'Hours' },
    { value: '01', label: 'Community Day' },
  ],
}

export const links = {
  /** Live '26 registration (Unstop). Every RegisterButton links here. */
  registration:
    'https://unstop.com/p/zenith26-duplicate-mlr-institute-of-technology-mlrit-hyderabad-1826211',
  /** Set to the live '26 problem statement URL when published. `null` opens the status dialog. */
  problemStatements: null,
  /** Team ID + shortlisting status lookup for registered teams. */
  teamStatus: 'https://zenith-team-id.tsaishreeharsha2304.workers.dev/',
  /** Genuine previous-edition destinations. */
  problemStatementsArchive: 'https://zenithps.vercel.app/',
  itineraryArchive: 'https://zenith-itinerary.vercel.app/',
  /**
   * Google Maps for the venue (MLRIT, Dundigal). A full google.com/maps URL
   * rather than the maps.app.goo.gl short link, which some networks and
   * blockers refuse to load. Works on desktop and opens the Maps app on phones.
   * Short link supplied: https://maps.app.goo.gl/KSZw5SexpNYxSbYD6
   */
  venueMap:
    'https://www.google.com/maps/search/?api=1&query=MLR+Institute+of+Technology%2C+Dundigal%2C+Hyderabad%2C+Telangana+500043',
  social: {
    instagram: 'https://www.instagram.com/mlrit_scope/',
    linkedin: 'https://www.linkedin.com/in/scope-club-mlrit-9017541a3/',
    x: 'https://x.com/MlritScope',
    github: 'https://github.com/scopeclub',
  },
}

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Tracks', href: '#tracks' },
  { label: 'Schedule', href: '#schedule' },
  { label: 'How it works', href: '#how-it-works' },
  { label: 'Speakers', href: '#speakers' },
  { label: 'Sponsors', href: '#sponsors' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
]

export const benefits = [
  {
    index: '01',
    title: 'Network',
    copy: 'Work on real industry problems and connect with industry experts and like-minded innovators.',
  },
  {
    index: '02',
    title: 'Workshops',
    copy: 'Learn from expert speakers through hands-on sessions covering AI, ML, Cloud Computing, Data Engineering, and AWS.',
  },
  {
    index: '03',
    title: 'Prize Pool',
    copy: 'Compete with teams from across the country and win a share of the ₹1,50,000 prize pool.',
  },
  {
    index: '04',
    title: 'Hiring',
    copy: 'Present to industry professionals, and stand out for potential hiring through our Intent to Hire initiative.',
  },
]

export const about = {
  mission: [
    'Three days of emerging technology, from AWS Student Community Day to a hackathon, where participants exchange ideas and build solutions to real-world challenges.',
    'Run with industry experts, on problem statements drawn from real industry challenges. Our Intent to Hire initiative, with the Training & Placements Department, opens potential hiring opportunities.',
  ],
  objectives: [
    'Encourage innovation and problem-solving',
    'Build hands-on learning and skill development',
    'Promote collaboration and teamwork',
    'Foster competitive spirit and engagement',
    'Connect with industry experts and mentors',
    'Gain exposure to cutting-edge technologies',
  ],
}

/**
 * Hackathon tracks. (Exported as `domains` for historical reasons; the site
 * calls them tracks.) `name` is what problemStatements[].domain must match.
 * Track names are official; descriptions and focus tags summarise the problem
 * statements in data/problemStatements.js.
 */
export const domains = [
  {
    index: '01',
    name: 'Healthcare',
    short: 'HLT',
    description:
      'AI that supports clinicians and patients: triage, discharge plans, readmission risk, medication safety and care in low-connectivity areas.',
    focus: ['Triage', 'Care plans', 'Readmission risk', 'Medication safety', 'Frontline care'],
    accent: 'pink',
  },
  {
    index: '02',
    name: 'Retail',
    short: 'RTL',
    description:
      'Data and AI for how retailers run: phantom stock, returns fraud, grounded shopping assistants, new-product forecasting and store feedback.',
    focus: ['Inventory', 'Returns fraud', 'Shopping assistant', 'Demand forecasting', 'Store feedback'],
    accent: 'mint',
  },
  {
    index: '03',
    name: 'BFSI',
    short: 'BFS',
    description:
      'Banking, Financial Services & Insurance: protecting customer data with role-aware PII masking, and guiding people to the right life cover.',
    focus: ['PII masking', 'Access control', 'Life insurance advisory', 'Financial calculators'],
    accent: 'purple',
  },
]

/**
 * Problem statements now live in data/problemStatements.js (12 statements:
 * HC-01…05, RT-01…05, BFSI-01…02). Re-exported so existing imports keep working.
 */
export { problemStatements } from './problemStatements'

export const timeline = {
  provisional: false,
  sourceLabel: 'ZENITH ’26 schedule',
  note: 'The ZENITH ’26 run of show: AWS Student Community Day followed by the 24-hour hackathon, 17—19 December.',
  items: [
    {
      date: 'Dec 17',
      year: '’26',
      title: 'AWS Student Community Day',
      copy: 'Gain insights from industry experts, attend interactive sessions, and build valuable professional connections.',
    },
    {
      date: 'Dec 18',
      year: '’26',
      title: 'Hackathon kickoff',
      copy: 'The 24-hour coding challenge officially begins. Teams start building innovative solutions.',
    },
    {
      date: 'Dec 19',
      year: '’26',
      title: 'Final presentations',
      copy: 'Teams showcase their projects and present their solutions to the judging panel.',
    },
    {
      date: 'Dec 19',
      year: '’26',
      title: 'Winners announced',
      copy: 'Celebrate innovation and recognize outstanding teams with a share of the ₹1,50,000 prize pool.',
    },
  ],
}

/**
 * "How it works" section: copy from updated_hackathon_phases.docx, verbatim.
 * Edit the wording here; the layout lives in components/Phases.jsx.
 */
export const phases = {
  note: "Free to enter at Phase 1 — you only pay if you're shortlisted for the 24-hour hackathon.",
  steps: [
    { title: 'Form your team', copy: '3–4 members. The team lead registers everyone at once.' },
    { title: 'Submit your PPT', copy: 'Free. Submit a PPT based on your selected problem statement.' },
    { title: 'Build at Phase 2', copy: 'Shortlisted? Confirm your seat and build for 24 hours.' },
  ],
  phase1: {
    tag: 'PHASE 01 • FREE',
    title: 'PROBLEM STATEMENT PPT SUBMISSION',
    points: [
      'Free — submit your PPT; no payment or card required.',
      'Teams of 3–4 members (team lead + members).',
      'All participating teams must submit a valid PPT addressing their selected problem statement.',
      'PPTs will be evaluated by industry professionals for problem relevance, clarity, feasibility, originality, and presentation quality.',
      'Submissions will undergo strict AI-based evaluation.',
      'A PPT template will be provided to all participating teams.',
    ],
  },
  phase2: {
    tag: 'PHASE 02',
    title: 'HACKATHON CHALLENGE',
    price: '₹499 / MEMBER',
    points: [
      'Pay ₹499 per member and upload the required documents.',
      '24-hour on-site hackathon at MLR Institute of Technology.',
      'Solutions will be judged by top industry professionals.',
    ],
    invite: 'BY INVITATION · 18–20 DECEMBER 2026 · MLR INSTITUTE OF TECHNOLOGY',
    invitePoints: ['Only shortlisted teams are invited.'],
  },
  tagline: 'One registration. Two phases. A 24-hour build for shortlisted teams.',
  policy: {
    tag: 'PHASE 01 • EVALUATION & SCREENING',
    title: ['AI SCREENING', 'POLICY.'],
    sub: 'Strict originality check for all Phase 1 PPT submissions prior to hackathon shortlisting.',
    blockTag: 'PHASE 01 • AI CONTENT SCREENING',
    blockTitle: 'MANDATORY AI CHECK & SHORTLISTING',
    intro:
      'In Phase 1, all submitted PPTs will be AI checked during the evaluation process to ensure authentic, team-authored submissions.',
    rules: [
      {
        ok: true,
        label: 'AI Content Screening:',
        copy: 'Every PPT submitted in Phase 1 will undergo a mandatory AI check as part of the evaluation process.',
      },
      {
        ok: false,
        label: 'Disqualification on Detection:',
        copy: 'Even if some AI content is detected in the PPT, the submission will be disqualified in the evaluation process.',
      },
      {
        ok: true,
        label: 'Hackathon Shortlisting:',
        copy: 'Only the PPTs that pass the AI screening will be shortlisted for the hackathon.',
      },
    ],
    strictTitle: 'STRICT ORIGINALITY REQUIREMENT',
    strictCopy:
      'Keep your Phase 1 PPT completely original — any detected AI content leads to disqualification, and only teams passing the AI screening advance to the Phase 2 hackathon.',
    closing: 'Original submissions only. Pass Phase 1 AI screening to be shortlisted for the 24-hour hackathon.',
  },
}

export const speakers = {
  provisional: true,
  note: 'The ZENITH ’26 lineup is being finalised. The profiles below speak from the previous edition.',
  people: [
    {
      name: 'Nagababu Medicharla',
      role: 'Principal Cloud Architect | AWS Ambassador | AWS Community Builder',
      linkedin: 'https://www.linkedin.com/in/nagababu-medicharla-b2a91a117/',
      photo: '/assets/speakers/nagababu-medicharla.jpg',
      accent: 'purple',
    },
    {
      name: 'Raghu Reddy',
      role: 'Lead Data Platform Engineer @ Razor Group | Ex- ZScaler | Cloud Native Organizers | AWS Community Builder | Platform Engineer | MLOps | GitOps | CKA Certified | Terraform Certified | AWS | 3X Azure | Speaker',
      linkedin: 'https://www.linkedin.com/in/raghureddycloud',
      photo: '/assets/speakers/raghu-reddy.jpg',
      accent: 'mint',
    },
    {
      name: 'Varsha Verma',
      role: 'AWS Community Builder | 11K+ LinkedIn | Tech Speaker | Lead Cloud Engineer | AWS | LINUX | DEVOPS | Terraform | DevOps Community Lead at TWS | Blogger | Public Speaker | Tech influencer',
      linkedin: 'https://www.linkedin.com/in/varsha-verma-cloud-devops',
      photo: '/assets/speakers/varsha-verma.jpg',
      accent: 'pink',
    },
    {
      name: 'Satyajit Samantray',
      role: 'Principal Cloud Architect at Searce | AWS Community Builder | AWS Ambassador | Public Speaker | 7*AWS | 1*AZURE | 1*GCP | CKA certified | Terraform | Linux | Hadoop | Helping Customers adopt Cloud',
      linkedin: 'https://www.linkedin.com/in/satyajit-samantray-b30a7075',
      photo: '/assets/speakers/satyajit-samantray.jpg',
      accent: 'purple',
    },
    {
      name: 'Vishnu Rachapudi',
      role: 'Works at @SUDO | AWS Community Builder | 12x AWS Certified | K[CNA,CSA] | Your Friendly Neighbourhood Cloud Guy',
      linkedin: 'https://www.linkedin.com/in/vishnu-rachapudi-28956920b',
      photo: '/assets/speakers/vishnu-rachapudi.jpg',
      accent: 'mint',
    },
    {
      name: 'Avinash Reddy Thipparthi',
      role: 'Aviz Academy | 8x AWS Certified | AWS Community Builder | Docker Captain',
      linkedin: 'https://www.linkedin.com/in/avizway',
      photo: '/assets/speakers/avinash-reddy-thipparthi.jpg',
      accent: 'pink',
    },
  ],
}

/**
 * Sponsors by tier. Each tier lists `slots` placeholder cards until real
 * sponsors are added to `sponsors`: { name, logo: '/assets/sponsors/x.webp', url }.
 */
export const sponsors = {
  tiers: [
    { name: 'Title Sponsor', size: 'title', slots: 1, sponsors: [] },
    { name: 'Associate Sponsors', size: 'associate', slots: 2, sponsors: [] },
    { name: 'Partners', size: 'partner', slots: 4, sponsors: [] },
  ],
}

export const faqs = [
  {
    q: 'What are the hackathon tracks?',
    a: 'The hackathon has three tracks: Healthcare, Retail and BFSI (Banking, Financial Services & Insurance).',
  },
  {
    q: 'Are there hiring opportunities?',
    a: 'Yes. Finalists present to a jury of professionals from leading MNCs and tech startups, and our Intent to Hire initiative can lead to potential hiring opportunities.',
  },
  {
    q: 'How does registration and selection work?',
    a: 'Phase 1 is free: submit a PPT on your chosen problem statement. Shortlisted teams pay ₹499 per member for Phase 2, the 24-hour on-site hackathon. See "How it works" above.',
  },
  {
    q: 'What tools and technologies can I use?',
    a: 'Participants can use any programming languages, frameworks or tools. AI-generated code is allowed, but you must understand its implementation.',
  },
  {
    q: 'Do I need a team to participate?',
    a: 'Teams have 3–4 members. The team lead registers everyone at once.',
  },
  {
    q: 'Will food or refreshments be provided?',
    a: 'Yes, refreshments will be provided for all participants during the event hours.',
  },
  {
    q: 'How will the projects be evaluated?',
    a: 'In Phase 1, industry professionals review your PPT for problem relevance, clarity, feasibility, originality and presentation quality, plus a mandatory AI-content check. In Phase 2, solutions are judged by industry professionals.',
  },
]

export const contact = {
  email: 'scopeclub@mlrinstitutions.ac.in',
  people: [
    { name: 'Ravindher', phone: '+91 70327 93341', tel: '+917032793341' },
    { name: 'Triveni', phone: '+91 96763 14810', tel: '+919676314810' },
  ],
  address: {
    line1: 'SCOPE Club — MT003',
    line2: 'MLR Institute of Technology',
    line3: 'Dundigal, Hyderabad',
    line4: 'Telangana, India — 500043',
  },
}
