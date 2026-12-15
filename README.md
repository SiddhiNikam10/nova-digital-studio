# NOVA Digital Studio — Frontend Engineering Portfolio

> **Digital experiences built to move brands forward.**

NOVA Digital Studio is a fictional creative digital agency built as a frontend engineering portfolio project. It demonstrates editorial UI/UX design, semantic HTML5, modern CSS3 architecture (custom properties, Grid, Flexbox, `clamp()`, container queries), ordinary JavaScript (ES6+), React functional components and hooks, React Router lazy loading, accessibility patterns, and Vercel deployment readiness.

> **Transparency Note:** NOVA Digital Studio is a demonstration brand. All six case studies, demo statistics, and studio timelines are clearly labeled illustrative concept data rather than real client engagements.

---

## Tech Stack

- **React 18** (functional components, hooks, `React.lazy` + `Suspense`, `ErrorBoundary`)
- **Vite 5** (dev server, manual vendor chunking, production bundle)
- **React Router 6** (`BrowserRouter`, nested case study routes `/projects/:slug`, custom 404 fallback)
- **CSS3** (custom properties in `variables.css`, responsive Grid & Flexbox, container queries, `clamp()` typography, `prefers-reduced-motion`)
- **Vanilla JavaScript (ES6+)** (pure form validation utilities, `IntersectionObserver`, `LocalStorage`, `Clipboard API`, passive scroll listeners)
- **Framer Motion** (subtle entrance & filtered grid transitions)
- **Lucide React** (crisp SVG iconography)

---

## Project Structure

```text
nova-digital-studio/
├── public/
│   ├── favicon.svg
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── components/
│   │   ├── sections/
│   │   │   ├── HeroSection.jsx
│   │   │   ├── TechStrip.jsx
│   │   │   ├── AboutSection.jsx
│   │   │   ├── ServicesSection.jsx
│   │   │   ├── WorkSection.jsx
│   │   │   ├── FeaturesLabSection.jsx
│   │   │   ├── PlaygroundSection.jsx
│   │   │   ├── ProcessSection.jsx
│   │   │   ├── PrinciplesSection.jsx
│   │   │   └── ContactSection.jsx
│   │   ├── Accordion.jsx
│   │   ├── Button.jsx
│   │   ├── ContactForm.jsx
│   │   ├── ErrorBoundary.jsx
│   │   ├── Modal.jsx
│   │   ├── Navbar.jsx
│   │   ├── ProjectArtwork.jsx
│   │   ├── ProjectCard.jsx
│   │   ├── ProjectFilter.jsx
│   │   ├── ScrollProgress.jsx
│   │   ├── ThemeToggle.jsx
│   │   └── Footer.jsx
│   ├── config/
│   │   └── site.js
│   ├── context/
│   │   └── ToastContext.jsx
│   ├── data/
│   │   ├── projects.js
│   │   ├── services.js
│   │   └── studioData.js
│   ├── hooks/
│   │   ├── useDocumentMeta.js
│   │   ├── useIntersectionObserver.js
│   │   ├── useReducedMotion.js
│   │   ├── useScrollProgress.js
│   │   └── useTheme.js
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Projects.jsx
│   │   ├── ProjectDetails.jsx
│   │   └── NotFound.jsx
│   ├── styles/
│   │   ├── variables.css
│   │   ├── global.css
│   │   ├── components.css
│   │   └── responsive.css
│   ├── utils/
│   │   └── validation.js
│   ├── App.jsx
│   └── main.jsx
├── .env.example
├── index.html
├── package.json
├── vercel.json
└── vite.config.js
```

---

## Local Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Build the production bundle:
   ```bash
   npm run build
   ```
4. Preview the production bundle locally:
   ```bash
   npm run preview
   ```

---

## Environment Variables & Contact Form Integration

No environment variables are required to run or build the portfolio. By default, `ContactForm` runs in **Safe Demo Mode**: it validates every field client-side and clearly informs the visitor that no email was transmitted.

To connect a real backend or form endpoint (e.g., Formspree, Resend proxy, or a Vercel Serverless Function `/api/contact`):

1. Copy `.env.example` to `.env.local`:
   ```bash
   cp .env.example .env.local
   ```
2. Set `VITE_CONTACT_ENDPOINT` to your HTTPS POST endpoint and `VITE_SITE_URL` to your deployed domain.
3. Add the same environment variables inside **Vercel Dashboard → Project Settings → Environment Variables** before redeploying.

Update your personal profile URLs (`GitHub`, `LinkedIn`, `demoEmail`) in [`src/config/site.js`](src/config/site.js) before publishing.

---

## Pushing to GitHub

```bash
git init
git add .
git commit -m "feat: initial NOVA Digital Studio portfolio"
git branch -M main
git remote add origin https://github.com/<your-username>/nova-digital-studio.git
git push -u origin main
```

---

## Deploying to Vercel

1. Log in to [vercel.com](https://vercel.com) and click **Add New → Project**.
2. Import your `nova-digital-studio` GitHub repository.
3. Keep the auto-detected settings:
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Click **Deploy**.
5. [`vercel.json`](vercel.json) rewrites all nested routes (such as `/projects/aurel` or `/404-demo`) to `/index.html` so refreshing any nested route works cleanly without a server 404.
