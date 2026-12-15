export const TECH_STACK = [
  'React',
  'JavaScript',
  'HTML5',
  'CSS3',
  'WordPress',
  'Elementor',
  'Git',
  'GitHub',
  'Vite',
  'Vercel'
];

export const ABOUT_PILLARS = [
  {
    title: 'Editorial Hierarchy',
    description:
      'Clear typographic scale, structured grid alignment, and deliberate whitespace over visual noise.'
  },
  {
    title: 'Accessible Interactions',
    description:
      'Keyboard-operable menus, modals, tabs, and semantic landmarks verified for real usability.'
  },
  {
    title: 'Responsive Precision',
    description:
      'Fluid clamp() scales, container queries, and touch-friendly controls from 320px to 1920px+.'
  },
  {
    title: 'Lean Engineering',
    description:
      'Native browser APIs (IntersectionObserver, LocalStorage, Clipboard) paired with clean React hooks.'
  }
];

export const DEMO_STATS = [
  {
    tag: 'Demo Metric · Case Studies',
    value: 6,
    suffix: '',
    label: 'Concept case studies with bespoke artwork & detail routes'
  },
  {
    tag: 'Demo Metric · UI Lab',
    value: 15,
    suffix: '+',
    label: 'Working interactive frontend features built without bloat'
  },
  {
    tag: 'Demo Metric · Breakpoints',
    value: 6,
    suffix: '',
    label: 'Target viewport tiers tested from 320px to 1920px+'
  },
  {
    tag: 'Demo Metric · Workflow',
    value: 4,
    suffix: ' Steps',
    label: 'Structured delivery process from discovery to deployment'
  }
];

export const INTERACTIVE_FEATURES_LIST = [
  { num: '01', name: 'Persistent Theme Switcher', detail: 'Saved in LocalStorage + HTML data-theme attribute' },
  { num: '02', name: 'Responsive Mobile Navigation', detail: 'Accessible drawer with Escape & auto-close' },
  { num: '03', name: 'Searchable Project Gallery', detail: 'Live category pills + keyword filtering' },
  { num: '04', name: 'Viewport-Triggered Counters', detail: 'IntersectionObserver animates once on entry' },
  { num: '05', name: 'Scroll-Progress Indicator', detail: 'Live top progress bar + percentage readout' },
  { num: '06', name: 'Back-to-Top Action', detail: 'Floating button after scroll + footer trigger' },
  { num: '07', name: 'Accessible FAQ Accordion', detail: 'Controlled expand/collapse with ARIA states' },
  { num: '08', name: 'Interactive Service Selector', detail: 'Pre-selects inquiry scope in the contact form' },
  { num: '09', name: 'Validated Contact Form', detail: 'Inline field checks + demo submission states' },
  { num: '10', name: 'Toast Notification System', detail: 'Live status feedback with dismiss controls' },
  { num: '11', name: 'Custom 404 Route', detail: 'Branded fallback page with route recovery' },
  { num: '12', name: 'Loading Skeletons', detail: 'Route Suspense fallback & async simulator' },
  { num: '13', name: 'Accessible Project Modal', detail: 'Focus return, backdrop click & Escape close' },
  { num: '14', name: 'Clipboard Email Copy', detail: 'Native Clipboard API with instant toast' },
  { num: '15', name: 'Subtle Desktop Spotlight', detail: 'Fine-pointer radial accent, real cursor preserved' }
];

export const FAQ_ITEMS = [
  {
    id: 'faq-portfolio',
    question: 'Is NOVA Digital Studio a real agency or a frontend portfolio project?',
    answer:
      'NOVA Digital Studio is a fictional digital studio created specifically as a frontend developer portfolio demonstration. All six case studies, demo metrics, and service baselines are illustrative concepts designed to showcase real React, CSS, JavaScript, and accessibility engineering.'
  },
  {
    id: 'faq-contact',
    question: 'Does the contact form actually send emails right now?',
    answer:
      'By default, the contact form runs in safe Demo Mode because no third-party email API key or backend endpoint is exposed in the frontend bundle. It validates inputs in real time, simulates loading/error/success states, and supports plugging in a real endpoint via VITE_CONTACT_ENDPOINT.'
  },
  {
    id: 'faq-stack',
    question: 'Why use plain React, Vite, and vanilla CSS instead of heavy UI frameworks?',
    answer:
      'Building design tokens, responsive grids, modals, tabs, and validation in plain CSS and JavaScript demonstrates core frontend fundamentals clearly—without hiding behind prebuilt component libraries or inflating bundle size.'
  },
  {
    id: 'faq-a11y',
    question: 'How does the site handle keyboard navigation and reduced motion?',
    answer:
      'Interactive controls expose semantic buttons, visible focus outlines, Escape-key closing for drawers and modals, and aria-live feedback. Enabling prefers-reduced-motion disables continuous marquee and orbital animations.'
  }
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Discover',
    summary: 'Understand the business, users, and requirements.',
    detail:
      'Audit content goals, user journeys, device constraints, and technical scope before opening a code editor.'
  },
  {
    step: '02',
    title: 'Design',
    summary: 'Establish the layout, visual system, and responsive behavior.',
    detail:
      'Define typography scales, spacing rhythm, accessible color contrast, and modular component states.'
  },
  {
    step: '03',
    title: 'Develop',
    summary: 'Build reusable components and implement interactions.',
    detail:
      'Author clean React functional components, semantic HTML, modern CSS layouts, and native browser API hooks.'
  },
  {
    step: '04',
    title: 'Deliver',
    summary: 'Test responsiveness, accessibility, performance, and deployment.',
    detail:
      'Verify breakpoints from 320px to 1920px+, check keyboard flows and console hygiene, and configure Vercel routing.'
  }
];

export const PROJECT_PRINCIPLES = [
  {
    code: 'PRINCIPLE 01',
    title: 'Clarity Over Ornament',
    description:
      'Every border, spacing step, and accent color exists to guide reading order and action—never to pad empty space with visual noise.'
  },
  {
    code: 'PRINCIPLE 02',
    title: 'Real Interactions Everywhere',
    description:
      'If a control appears clickable—a filter pill, service row, copy button, or form field—it performs real, predictable work with clear feedback.'
  },
  {
    code: 'PRINCIPLE 03',
    title: 'Honest Engineering Metrics',
    description:
      'Instead of fabricated client testimonials or invented conversion percentages, NOVA highlights verifiable craft: semantic structure, accessibility, and lean bundles.'
  }
];
