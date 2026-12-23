/**
 * Centralized portfolio content.
 * Update your details, projects, skills, and links right here
 * without touching component code.
 */

export const PROFILE = {
  brand: 'Goutam.',
  fullName: 'Goutam Kumar Jha',
  role: 'Frontend Developer & UI/UX Designer',
  availability: 'Open to UI/UX & frontend roles',
  locationShort: 'Jaipur',
  educationLine: 'Final-year B.Tech (IT), JECRC Jaipur · Based in Bhiwadi, Rajasthan',
  headlinePrefix: 'I design and build interfaces people',
  headlineEmphasis: 'enjoy',
  headlineSuffix: 'using.',
  lead:
    'Frontend developer and aspiring UI/UX designer from Jaipur. I turn ideas into clean, responsive React.js experiences, with a growing focus on usability, hierarchy and design systems.',
  email: 'goutamjha.it27@gmail.com',
  phoneDisplay: '+91 77371 07679',
  phoneHref: 'tel:+917737107679',
  linkedin: 'https://www.linkedin.com/in/goutam-kumar-jha-59b628282/',
  github: 'https://github.com/7Goutam',
  year: 2026,
};

export const NAV_LINKS = [
  { id: 'work', label: 'Work' },
  { id: 'process', label: 'Process' },
  { id: 'system', label: 'Design system' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

export const STATS = [
  { value: 4, suffix: '', label: 'Projects shipped', detail: 'Client, UI, community & ML' },
  { value: 8.6, decimals: 2, suffix: '', label: 'CGPA, B.Tech IT', detail: 'JECRC Jaipur' },
  { value: 3, suffix: '+', label: 'Hackathon awards', detail: 'Top 50 & Top 20 finishes' },
  { value: 250, suffix: '+', label: 'LeetCode problems', detail: 'DSA & problem solving' },
];

export const PROJECT_CATEGORIES = [
  { id: 'all', label: 'All work' },
  { id: 'client', label: 'Client work' },
  { id: 'ui', label: 'E-commerce UI' },
  { id: 'community', label: 'Community' },
  { id: 'systems', label: 'Beyond UI' },
];

export const PROJECTS = [
  {
    id: 'ambeebuilders',
    index: '01',
    category: 'client',
    typeLabel: 'Client website',
    title: 'AmbeeBuilders',
    role: 'Web developer intern',
    context: 'Real estate startup',
    year: '2026',
    meta: 'Web developer intern · Real estate startup · 2026',
    accentFrom: '#d9774b',
    accentTo: '#8c3314',
    summary:
      'End-to-end digital presence for a real estate startup, structured to build trust quickly and guide visitors toward enquiry.',
    goal:
      'Give a real estate startup a professional digital presence that brings in leads.',
    whatIDid:
      'Designed, developed and deployed the website end to end, and worked directly with the client to gather requirements.',
    focus:
      'Responsive layout, clear structure and a simple path to enquiry.',
    highlights: [
      'Direct client collaboration from requirements gathering through deployment',
      'Information architecture tailored for mobile property browsing and trust',
      'Friction-free enquiry path placed at clear decision points across the page',
    ],
    tags: ['Client Project', 'Responsive Design', 'Frontend', 'Deployment'],
    liveUrl: 'https://ambeebuilders.in',
    githubUrl: null,
  },
  {
    id: 'skincare',
    index: '02',
    category: 'ui',
    typeLabel: 'E-commerce UI',
    title: 'Premium Skincare Website',
    role: 'Design & Frontend',
    context: 'Personal project',
    year: '2025',
    meta: 'React.js · Tailwind CSS · Personal project · 2025',
    accentFrom: '#3f8a79',
    accentTo: '#1c4a3f',
    summary:
      'An editorial e-commerce storefront focused on calm visual pacing, reusable React components, and smooth product browsing.',
    goal:
      'Create a storefront that feels elegant, premium and easy to browse.',
    whatIDid:
      'Built reusable components and dynamic product sections, with React Hooks for smooth navigation and interaction.',
    focus:
      'Visual polish, consistency and a scalable component structure.',
    highlights: [
      'Reusable product cards, navigation patterns, and layout primitives',
      'Interactive storefront browsing powered by clean React Hooks state',
      'Balanced typography, generous whitespace, and tactile visual polish',
    ],
    tags: ['React.js', 'Tailwind CSS', 'React Hooks', 'UI Design'],
    liveUrl: 'https://skincare-three-iota.vercel.app/',
    githubUrl: null,
  },
  {
    id: 'soch',
    index: '03',
    category: 'community',
    typeLabel: 'Community platform',
    title: 'SOCH – Social Club Website',
    role: 'Lead Frontend & Vertical Head',
    context: 'Team SOCH · JECRC',
    year: '2025',
    meta: 'Official site for Team SOCH · JECRC · 2025',
    accentFrom: '#5b6fb3',
    accentTo: '#2b366b',
    summary:
      'The official campus community hub for discovering outreach initiatives, registering for events, and browsing past event galleries.',
    goal:
      'One place where students discover outreach events and sign up.',
    whatIDid:
      'Built the official site with an event registration system and a responsive photo gallery that documents events on any device.',
    focus:
      'Easy sign-up flow and a gallery that works on small screens.',
    highlights: [
      'Streamlined event discovery and registration flow built for busy students',
      'Mobile-friendly photo gallery capturing community outreach moments',
      'Serves as the live official platform for Team SOCH at JECRC',
    ],
    tags: ['Community', 'Event Registration', 'Responsive Gallery', 'Web Dev'],
    liveUrl: 'https://soch-sigma.vercel.app/',
    githubUrl: 'https://github.com/7Goutam/Soch',
  },
  {
    id: 'eduauth',
    index: '04',
    category: 'systems',
    typeLabel: 'Beyond the UI',
    title: 'EduAuth',
    role: 'Pipeline Design & ML',
    context: 'Academic verification system',
    year: '2025–26',
    meta: 'Python · OpenCV · Tesseract OCR · Scikit-learn · 2025–26',
    accentFrom: '#b0894c',
    accentTo: '#5e4521',
    summary:
      'A three-stage verification pipeline combining computer vision, OCR extraction, record matching, and ML anomaly detection.',
    goal:
      'Detect forged or inconsistent academic certificates.',
    whatIDid:
      'Designed a three-stage pipeline: OCR extraction, database matching against institutional records, and ML anomaly detection.',
    focus:
      'Problem solving, structured data and technical communication.',
    highlights: [
      'Stage 1: OpenCV preprocessing and Tesseract OCR field extraction',
      'Stage 2: Structured comparison against institutional reference records',
      'Stage 3: Scikit-learn anomaly detection to flag potential tampering',
    ],
    tags: ['Python', 'OpenCV', 'Tesseract OCR', 'Scikit-learn'],
    liveUrl: null,
    githubUrl: 'https://github.com/Sahil-Goswami07/EDUAUTH.git',
  },
];

export const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Understand',
    short: 'Clarify the user, the goal and the key tasks before touching any layout.',
    detail:
      'I start by aligning on who will use the product, what problem they are trying to solve, and the single most important action on each screen.',
    deliverable: 'Goal statement & task checklist',
    principle: 'Clarity before pixels',
  },
  {
    number: '02',
    title: 'Wireframe',
    short: 'Sketch user flows and screen layouts to settle structure early.',
    detail:
      'Low-fidelity layouts make it fast to rearrange hierarchy, simplify navigation, and remove unnecessary steps before visual polish gets in the way.',
    deliverable: 'User flows & low-fi screen sketches',
    principle: 'Structure over decoration',
  },
  {
    number: '03',
    title: 'Design',
    short: 'Apply hierarchy, typography, spacing and colour, then check them on mobile.',
    detail:
      'Using clear typographic scale, consistent spacing tokens, and accessible contrast, I shape interfaces that feel calm and effortless across screen sizes.',
    deliverable: 'UI system, color & type tokens',
    principle: 'Visual hierarchy & contrast',
  },
  {
    number: '04',
    title: 'Build',
    short: 'Turn the design into responsive, reusable React components.',
    detail:
      'Design decisions translate directly into clean semantic HTML, CSS custom properties, and modular React components with thoughtful interactive states.',
    deliverable: 'Responsive React.js codebase',
    principle: 'System thinking in code',
  },
  {
    number: '05',
    title: 'Review',
    short: 'Gather feedback, improve and explain the reasoning behind each choice.',
    detail:
      'I test keyboard navigation, mobile tap targets, and real user flows, then refine rough edges and document the rationale behind each decision.',
    deliverable: 'Refined build & UX rationale',
    principle: 'Iterate with intent',
  },
];

export const DESIGN_TOKENS_PREVIEW = [
  {
    name: 'Accent',
    token: '--accent',
    lightHex: '#C2410C',
    darkHex: '#FB8A5A',
    role: 'Primary actions & highlights',
    cssVar: 'var(--accent)',
  },
  {
    name: 'Support',
    token: '--accent2',
    lightHex: '#0F766E',
    darkHex: '#5EEAD4',
    role: 'Focus rings & status cues',
    cssVar: 'var(--accent2)',
  },
  {
    name: 'Ink',
    token: '--text',
    lightHex: '#1C1917',
    darkHex: '#F4EFE7',
    role: 'Headings & primary copy',
    cssVar: 'var(--text)',
  },
  {
    name: 'Soft',
    token: '--soft',
    lightHex: '#FBE6D8',
    darkHex: '#3B2A20',
    role: 'Badges & gentle hover tints',
    cssVar: 'var(--soft)',
  },
  {
    name: 'Canvas',
    token: '--bg',
    lightHex: '#FBF7F1',
    darkHex: '#14110E',
    role: 'Warm editorial background',
    cssVar: 'var(--bg)',
  },
];

export const ACCENT_PRESETS = [
  { id: 'terracotta', label: 'Terracotta', swatch: '#c2410c' },
  { id: 'teal', label: 'Deep Teal', swatch: '#0f766e' },
  { id: 'indigo', label: 'Studio Indigo', swatch: '#3730a3' },
];

export const USABILITY_PRINCIPLES = [
  '44px minimum tap targets across buttons & nav links',
  'Always-visible keyboard focus rings in contrasting teal',
  'Light & dark themes respecting system preference',
  'Mobile-first, responsive layouts with clean drawer nav',
  'All motion honors prefers-reduced-motion settings',
];

export const SKILL_GROUPS = [
  {
    id: 'frontend',
    title: 'Frontend',
    subtitle: 'Interfaces, styling & component craft',
    variant: 'solid',
    items: ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Tailwind CSS', 'Material UI', 'Vite'],
  },
  {
    id: 'backend',
    title: 'Backend & tools',
    subtitle: 'Data flow, APIs & daily workflow',
    variant: 'solid',
    items: ['Node.js', 'Express.js', 'MongoDB', 'REST APIs', 'Git & GitHub'],
  },
  {
    id: 'learning',
    title: 'Currently learning',
    subtitle: 'Deepening UI/UX foundations',
    variant: 'dashed',
    items: ['Figma', 'Wireframing', 'Prototyping', 'Accessibility'],
  },
];

export const CREDENTIALS = [
  {
    type: 'Certification',
    title: 'Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate',
  },
  {
    type: 'Coursework',
    title: 'Full Stack Web Development, Apna College',
  },
  {
    type: 'Recognition',
    title: 'Awarded in 3+ hackathons, including Top 50 and Top 20',
  },
  {
    type: 'Leadership',
    title: 'Vertical Head, SOCH (Social Outreach & Community Help), JECRC',
  },
];
