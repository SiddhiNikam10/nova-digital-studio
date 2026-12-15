export const PROJECT_CATEGORIES = ['All', 'E-commerce', 'Business', 'Portfolio', 'Dashboard'];

export const PROJECTS = [
  {
    slug: 'aurel',
    title: 'AUREL',
    subtitle: 'Botanical Skincare Storefront',
    category: 'E-commerce',
    year: '2026',
    span: 'featured',
    stack: ['React', 'CSS Grid', 'LocalStorage', 'Framer Motion'],
    overview:
      'An editorial e-commerce concept for a minimalist skincare line, pairing calm product storytelling with instant regimen filtering and an accessible quick-preview flow.',
    palette: {
      bg: '#121310',
      surface: '#1D2019',
      accent: '#C6F432',
      secondary: '#D9D2C5'
    },
    artworkType: 'aurel',
    challenge:
      'Skincare storefronts often overwhelm shoppers with dense ingredient tables, slow filter reloads, and aggressive popups. The goal for AUREL was to design a calm, tactile shopping experience where users can narrow down products by skin concern without losing editorial polish.',
    designApproach:
      'Built around generous negative space, warm stone neutrals contrasted against sharp monospace ingredient tags, and tall product framing. Interactive controls remain anchored in predictable positions so the user never hunts for filters or pricing.',
    mainFeatures: [
      'Client-side multi-attribute filtering (All, Cleansers, Serums, SPF) without page reload',
      'Accessible quick-view modal with full keyboard Escape & focus return',
      'Persistent LocalStorage wishlist/preference state across sessions',
      'Container-query responsive product cards that adapt from 1-column mobile to split desktop grids'
    ],
    developmentProcess:
      'Started with semantic HTML product cards and fluid CSS clamp() typography, then layered React state for instant filtering and Framer Motion layout transitions wrapped in reduced-motion guards.',
    technologyChoices:
      'Chosen plain React hooks over heavy state libraries to keep bundle overhead small, paired with native CSS Grid and custom properties for rapid theme consistency.',
    performanceAccessibility:
      'Explicit aspect-ratio boxes prevent Cumulative Layout Shift (CLS). Every filter button uses aria-pressed states, clear focus rings, and sufficient color contrast across both dark and light tokens.'
  },
  {
    slug: 'vertex',
    title: 'VERTEX',
    subtitle: 'SaaS Telemetry & Analytics Console',
    category: 'Dashboard',
    year: '2026',
    span: 'compact',
    stack: ['React', 'JavaScript ES6+', 'SVG Charts', 'IntersectionObserver'],
    overview:
      'A high-density SaaS analytics workspace designed to surface latency, usage cohorts, and deployment health using crisp custom SVG visualizations and keyboard-friendly tabs.',
    palette: {
      bg: '#0C0E12',
      surface: '#161A22',
      accent: '#C6F432',
      secondary: '#7DD3FC'
    },
    artworkType: 'vertex',
    challenge:
      'Analytics dashboards frequently suffer from visual clutter, sluggish table rendering, and poor mobile usability when charts overflow narrow viewports.',
    designApproach:
      'Applied strict tabular monospace numerals, clear 1px structural borders, and restrained color encoding—reserving electric lime strictly for primary trendlines and active states.',
    mainFeatures: [
      'Custom lightweight SVG sparklines and bar charts with zero third-party charting bloat',
      'Keyboard-accessible time-window tab switcher (24H, 7D, 30D)',
      'Skeleton loading state pattern for simulated asynchronous data refreshes',
      'Responsive grid layout collapsing cleanly to single-column KPI cards on 320px viewports'
    ],
    developmentProcess:
      'Modeled dashboard metrics as deterministic pure JS data structures, built reusable KPI stat primitives, and verified alignment across desktop and tablet breakpoints.',
    technologyChoices:
      'Hand-authored inline SVG charts in React avoid 150KB+ charting libraries while remaining crisp at every retina DPI and theme mode.',
    performanceAccessibility:
      'Tabular figures prevent jitter during counter updates. Interactive chart tabs expose proper role="tablist" and aria-selected attributes.'
  },
  {
    slug: 'monochrome',
    title: 'MONOCHROME',
    subtitle: 'Architectural Photography Monograph',
    category: 'Portfolio',
    year: '2025',
    span: 'compact',
    stack: ['React Router', 'CSS3', 'Lazy Loading', 'Framer Motion'],
    overview:
      'A quiet, gallery-inspired photography portfolio built for high-contrast black-and-white architectural series with distraction-free viewing and smooth route transitions.',
    palette: {
      bg: '#0A0A0A',
      surface: '#161616',
      accent: '#F5F5F0',
      secondary: '#A3A3A3'
    },
    artworkType: 'monochrome',
    challenge:
      'Photography portfolios need imagery to lead without UI chrome competing for attention, while still providing clear project metadata, series navigation, and fast initial load.',
    designApproach:
      'Stripped the interface down to Swiss-inspired typographic indexes, thin hairline rules, and asymmetrical plate pairings where whitespace acts as a gallery mat.',
    mainFeatures: [
      'Asymmetrical editorial plate layout with variable column spans',
      'Lazy-loaded route components and deferred offscreen visual frames',
      'Accessible lightbox modal with series metadata and keyboard dismissal',
      'Strict prefers-reduced-motion compliance for gallery transitions'
    ],
    developmentProcess:
      'Prototyped the grid proportions in pure CSS Grid first to validate 375px, 768px, and 1440px compositions before wiring React Router views.',
    technologyChoices:
      'Vite code-splitting keeps individual gallery pages lightweight, and CSS custom properties handle dark/light gallery inversion seamlessly.',
    performanceAccessibility:
      'Descriptive alt summaries accompany every visual plate, and focus outlines remain high-contrast against dark gallery frames.'
  },
  {
    slug: 'earthform',
    title: 'EARTHFORM',
    subtitle: 'Circular Architecture & Material Brand',
    category: 'Business',
    year: '2025',
    span: 'featured',
    stack: ['HTML5', 'CSS3', 'React', 'Validation Utils'],
    overview:
      'A corporate storytelling site for a fictional sustainable building materials studio, balancing long-form material specifications with a clean sample-request workflow.',
    palette: {
      bg: '#11120E',
      surface: '#1B1D17',
      accent: '#C6F432',
      secondary: '#B8C4A9'
    },
    artworkType: 'earthform',
    challenge:
      'Industrial and sustainability brands often fall into generic green gradients or dense PDF downloads that fail on mobile devices.',
    designApproach:
      'Combined earthy dark olive surfaces with structured specification tables, clear lifecycle diagrams, and progressive accordion disclosures for technical sheets.',
    mainFeatures: [
      'Expandable material specification accordions with accessible ARIA triggers',
      'Editorial storytelling blocks paired with custom architectural SVG schematics',
      'Client-side validated sample inquiry form with clear inline field feedback',
      'Semantic landmark structure for assistive screen-reader navigation'
    ],
    developmentProcess:
      'Structured content around modular data schemas so material blocks, specs, and FAQ entries render from clean, maintainable JavaScript modules.',
    technologyChoices:
      'Built with pure React + vanilla JS validation utilities to demonstrate clean separation between UI presentation and input validation logic.',
    performanceAccessibility:
      'Every accordion panel tracks aria-expanded and aria-controls accurately; contrast ratios stay well above WCAG AA across muted olive tones.'
  },
  {
    slug: 'velocity',
    title: 'VELOCITY',
    subtitle: 'Performance Running & Training Club',
    category: 'Business',
    year: '2025',
    span: 'featured',
    stack: ['React', 'CSS Animations', 'IntersectionObserver', 'Vite'],
    overview:
      'An energetic athletic brand platform highlighting training programs, interactive pace calculators/selectors, and responsive editorial schedules.',
    palette: {
      bg: '#09090B',
      surface: '#141418',
      accent: '#C6F432',
      secondary: '#E4E4E7'
    },
    artworkType: 'velocity',
    challenge:
      'Sports websites frequently overuse heavy autoplay video backgrounds that stall mobile connections and distract from class schedules and program signups.',
    designApproach:
      'Replaced heavy video loops with crisp kinetic SVG geometry, bold condensed display typography, and scannable weekly training blocks.',
    mainFeatures: [
      'Viewport-triggered IntersectionObserver animations for training metrics',
      'Interactive program selector tabs filtering beginner, tempo, and marathon tracks',
      'High-contrast action buttons with generous 44px+ touch targets',
      'Zero heavy video dependencies—instant paint on mobile networks'
    ],
    developmentProcess:
      'Focused on lightweight CSS transforms and GPU-friendly opacity transitions, ensuring smooth 60fps interactions without layout thrashing.',
    technologyChoices:
      'Custom IntersectionObserver hook triggers metric reveals once on scroll without needing external scroll-jacking libraries.',
    performanceAccessibility:
      'Respects reduced-motion settings automatically by disabling kinetic motion while keeping all content immediately legible.'
  },
  {
    slug: 'orbit',
    title: 'ORBIT',
    subtitle: 'Developer Infrastructure Launchpad',
    category: 'Business',
    year: '2026',
    span: 'compact',
    stack: ['React', 'Space Grotesk', 'JetBrains Mono', 'Vercel'],
    overview:
      'A crisp product launch page for a fictional edge-compute startup, featuring technical architecture visuals, interactive CLI snippet tabs, and clean pricing tiers.',
    palette: {
      bg: '#080A0C',
      surface: '#11161B',
      accent: '#C6F432',
      secondary: '#94A3B8'
    },
    artworkType: 'orbit',
    challenge:
      'Developer tools require credibility within seconds—overly decorative visuals feel untrustworthy, while walls of text lose non-technical stakeholders.',
    designApproach:
      'Paired precise monospace technical metadata with clean architectural node diagrams and an interactive tabbed preview of configuration states.',
    mainFeatures: [
      'Custom orbital SVG topology visual representing edge node routing',
      'Interactive tabbed code/config switcher with copy-to-clipboard toast feedback',
      'Structured FAQ accordion addressing latency, regions, and developer workflows',
      'Vercel SPA rewrite compatibility for direct deep-linking'
    ],
    developmentProcess:
      'Designed reusable Tab, Accordion, and Toast primitives that directly mirror the production component system inside NOVA Digital Studio.',
    technologyChoices:
      'Uses native Clipboard API with graceful fallback feedback and clean React Router deep linking.',
    performanceAccessibility:
      'Complete keyboard navigation across tabs and copy controls, plus live status announcements via aria-live regions.'
  }
];

export function getProjectBySlug(slug) {
  return PROJECTS.find((project) => project.slug === slug);
}
