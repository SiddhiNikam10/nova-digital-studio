import { useEffect, useState } from 'react';
import { CheckCircle2, AlertCircle, Layers } from 'lucide-react';
import { useToast } from '../../context/ToastContext';
import { Accordion } from '../Accordion';
import { Button } from '../Button';
import { Modal } from '../Modal';
import { ThemeToggle } from '../ThemeToggle';

const PLAYGROUND_TABS = [
  {
    id: 'tokens',
    label: 'Design Tokens',
    heading: 'CSS Custom Properties',
    body: 'Colors, fluid clamp() typography scales, and spacing tokens live in variables.css and adapt automatically between dark (#080808) and light (#F4F4EE) themes.'
  },
  {
    id: 'hooks',
    label: 'Custom Hooks',
    heading: 'Native Browser APIs',
    body: 'useTheme, useScrollProgress, useIntersectionObserver, and useReducedMotion encapsulate side effects cleanly with proper listener cleanup.'
  },
  {
    id: 'a11y',
    label: 'Accessibility',
    heading: 'Keyboard & ARIA Focus',
    body: 'Modals restore focus on close, Escape closes drawers and dialogs, and form controls link inline errors via aria-describedby.'
  }
];

const MINI_ACCORDION = [
  {
    id: 'pg-1',
    question: 'Reusable Component Primitives',
    answer:
      'Button, Modal, Accordion, and ProjectCard accept clean props so UI patterns stay consistent across every route.'
  },
  {
    id: 'pg-2',
    question: 'Persistent Preferences via LocalStorage',
    answer:
      'Try toggling the Playground Density or Site Theme—your choice persists across browser reloads.'
  }
];

export function PlaygroundSection({ theme, onToggleTheme }) {
  const { addToast } = useToast();
  const [activeTab, setActiveTab] = useState(PLAYGROUND_TABS[0].id);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [inputSample, setInputSample] = useState('nova.studio');
  const [loadingDemo, setLoadingDemo] = useState(false);
  const [density, setDensity] = useState(() => {
    try {
      return window.localStorage.getItem('nova-pg-density') || 'comfortable';
    } catch {
      return 'comfortable';
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem('nova-pg-density', density);
    } catch {
      // Ignore storage errors
    }
  }, [density]);

  const currentTab = PLAYGROUND_TABS.find((t) => t.id === activeTab) || PLAYGROUND_TABS[0];
  const isInputValid = inputSample.trim().length >= 3 && !inputSample.includes(' ');

  const triggerLoadingBtn = () => {
    setLoadingDemo(true);
    window.setTimeout(() => {
      setLoadingDemo(false);
      addToast({
        tone: 'success',
        title: 'Playground action complete',
        message: 'Reusable Button loading state finished cleanly.'
      });
    }, 900);
  };

  return (
    <section
      id="playground"
      className="section"
      aria-labelledby="playground-heading"
    >
      <div className="container">
        <div className="section-header">
          <div>
            <span className="section-eyebrow">05 / Component System</span>
            <h2 id="playground-heading" className="section-title">
              Development Playground.
            </h2>
          </div>
          <p className="section-lead">
            A live inspection bench for reusable React components, validation
            states, accessible tabs, dialogs, and persistent design-token controls.
          </p>
        </div>

        <div className="playground-grid">
          {/* Card 1: Buttons, Badges, Theme & Density */}
          <div
            className="playground-card"
            style={{ padding: density === 'compact' ? '1.1rem' : '1.5rem' }}
          >
            <div className="playground-card__head">
              <div>
                <span className="mono text-accent" style={{ fontSize: '0.72rem' }}>
                  01 · BUTTONS, BADGES &amp; THEME
                </span>
                <h3 style={{ fontSize: '1.15rem', marginTop: '0.2rem' }}>
                  Action &amp; Status Primitives
                </h3>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() =>
                    setDensity((prev) => (prev === 'comfortable' ? 'compact' : 'comfortable'))
                  }
                >
                  Density: {density}
                </Button>
                <ThemeToggle theme={theme} onToggle={onToggleTheme} />
              </div>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem' }}>
              <Button variant="primary" size="sm" onClick={triggerLoadingBtn} isLoading={loadingDemo}>
                {loadingDemo ? 'Working...' : 'Primary Action'}
              </Button>
              <Button
                variant="secondary"
                size="sm"
                onClick={() =>
                  addToast({
                    tone: 'accent',
                    title: 'Secondary button clicked',
                    message: 'Triggered from the reusable Button component.'
                  })
                }
              >
                Secondary
              </Button>
              <Button variant="ghost" size="sm" onClick={() => setIsModalOpen(true)}>
                Open Modal Dialog
              </Button>
              <Button variant="primary" size="sm" disabled>
                Disabled
              </Button>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              <span className="badge">DEFAULT BADGE</span>
              <span className="badge badge--accent">ELECTRIC LIME</span>
              <span className="badge badge--success">VALID STATE</span>
              <span className="badge badge--error">ERROR STATE</span>
            </div>
          </div>

          {/* Card 2: Form Validation States */}
          <div
            className="playground-card"
            style={{ padding: density === 'compact' ? '1.1rem' : '1.5rem' }}
          >
            <div className="playground-card__head">
              <div>
                <span className="mono text-accent" style={{ fontSize: '0.72rem' }}>
                  02 · FORM STATES
                </span>
                <h3 style={{ fontSize: '1.15rem', marginTop: '0.2rem' }}>
                  Live Input Validation
                </h3>
              </div>
              <span className={`badge ${isInputValid ? 'badge--success' : 'badge--error'}`}>
                {isInputValid ? 'VALID' : 'NEEDS FIX'}
              </span>
            </div>

            <div className="form-field">
              <label htmlFor="pg-slug-input" className="form-label">
                Project Handle (3+ chars, no spaces)
              </label>
              <input
                id="pg-slug-input"
                type="text"
                value={inputSample}
                onChange={(e) => setInputSample(e.target.value)}
                aria-invalid={!isInputValid}
                className={`form-control ${
                  isInputValid ? 'form-control--valid' : 'form-control--error'
                }`}
              />
              {isInputValid ? (
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.78rem', color: 'var(--success)' }}>
                  <CheckCircle2 size={14} aria-hidden="true" />
                  <span>Slug format looks clean.</span>
                </span>
              ) : (
                <span className="form-error" role="alert">
                  <AlertCircle size={14} aria-hidden="true" />
                  <span>Enter at least 3 characters without spaces.</span>
                </span>
              )}
            </div>

            <div className="form-field">
              <label htmlFor="pg-readonly-input" className="form-label">
                Disabled Token Input
              </label>
              <input
                id="pg-readonly-input"
                type="text"
                value="--accent: #C6F432"
                disabled
                className="form-control"
                style={{ opacity: 0.6, cursor: 'not-allowed' }}
              />
            </div>
          </div>

          {/* Card 3: Accessible Tabs */}
          <div
            className="playground-card"
            style={{ padding: density === 'compact' ? '1.1rem' : '1.5rem' }}
          >
            <div className="playground-card__head">
              <div>
                <span className="mono text-accent" style={{ fontSize: '0.72rem' }}>
                  03 · TABBED INTERFACE
                </span>
                <h3 style={{ fontSize: '1.15rem', marginTop: '0.2rem' }}>
                  ARIA Tab Switcher
                </h3>
              </div>
              <Layers size={18} className="text-secondary" aria-hidden="true" />
            </div>

            <div className="tabs-list" role="tablist" aria-label="Architecture showcase tabs">
              {PLAYGROUND_TABS.map((tab) => {
                const selected = tab.id === activeTab;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    id={`pg-tab-${tab.id}`}
                    aria-selected={selected}
                    aria-controls={`pg-tabpanel-${tab.id}`}
                    onClick={() => setActiveTab(tab.id)}
                    className={`tab-btn ${selected ? 'tab-btn--active' : ''}`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div
              id={`pg-tabpanel-${currentTab.id}`}
              role="tabpanel"
              aria-labelledby={`pg-tab-${currentTab.id}`}
              style={{
                padding: '1rem 1.15rem',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--border)',
                backgroundColor: 'var(--bg)'
              }}
            >
              <h4 style={{ fontSize: '1rem', marginBottom: '0.4rem' }}>{currentTab.heading}</h4>
              <p className="text-secondary" style={{ fontSize: 'var(--text-sm)' }}>
                {currentTab.body}
              </p>
            </div>
          </div>

          {/* Card 4: Reusable Accordion */}
          <div
            className="playground-card"
            style={{ padding: density === 'compact' ? '1.1rem' : '1.5rem' }}
          >
            <div className="playground-card__head">
              <div>
                <span className="mono text-accent" style={{ fontSize: '0.72rem' }}>
                  04 · DISCLOSURE &amp; ACCORDION
                </span>
                <h3 style={{ fontSize: '1.15rem', marginTop: '0.2rem' }}>
                  Expandable Content Blocks
                </h3>
              </div>
            </div>

            <Accordion items={MINI_ACCORDION} defaultOpenId="pg-1" />
          </div>
        </div>
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Accessible Modal Component"
        subtitle="PLAYGROUND · DIALOG PATTERN"
      >
        <p className="text-secondary" style={{ marginBottom: '1rem' }}>
          This reusable <code>Modal</code> locks background scrolling, traps
          attention inside the dialog surface, closes via the <code>Escape</code>{' '}
          key or backdrop click, and restores keyboard focus back to the trigger
          button when dismissed.
        </p>
        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <Button variant="primary" size="sm" onClick={() => setIsModalOpen(false)}>
            Got It
          </Button>
        </div>
      </Modal>
    </section>
  );
}
