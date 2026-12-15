/**
 * Centralized Studio Configuration & External Links
 * Keep all external profile URLs, demo contact addresses, and env lookups here.
 */

export const SITE_CONFIG = {
  name: 'NOVA Digital Studio',
  shortName: 'NOVA',
  tagline: 'Digital experiences built to move brands forward.',
  description:
    'A fictional creative digital studio built as a frontend engineering portfolio project.',
  demoEmail: 'nikamsiddhi52@gmail.com',
  locationLabel: 'REMOTE · EDITORIAL WEB ENGINEERING',
  siteUrl: import.meta.env.VITE_SITE_URL || 'https://nova-digital-studio.vercel.app',
  contactEndpoint: import.meta.env.VITE_CONTACT_ENDPOINT || '',
  socials: [
    {
      id: 'github',
      label: 'GitHub',
      handle: 'github.com/SiddhiNikam10',
      url: 'https://github.com/SiddhiNikam10'
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      handle: 'linkedin.com/in/siddhinikam',
      url: 'https://www.linkedin.com/in/siddhinikam'
    }
  ],
  navItems: [
    { id: 'home', label: 'Home', path: '/#home' },
    { id: 'services', label: 'Services', path: '/#services' },
    { id: 'work', label: 'Selected Work', path: '/#work' },
    { id: 'about', label: 'About', path: '/#about' },
    { id: 'contact', label: 'Contact', path: '/#contact' }
  ]
};
