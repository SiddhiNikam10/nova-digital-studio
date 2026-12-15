import { useState } from 'react';
import { Check, Copy, RefreshCw, Sparkles } from 'lucide-react';
import { SITE_CONFIG } from '../../config/site';
import { SERVICES } from '../../data/services';
import { FAQ_ITEMS, INTERACTIVE_FEATURES_LIST } from '../../data/studioData';
import { useToast } from '../../context/ToastContext';
import { Accordion } from '../Accordion';
import { Button } from '../Button';

export function FeaturesLabSection({
  selectedServiceTitle,
  onSelectService,
  theme,
  onToggleTheme
}) {
  const { addToast } = useToast();
  const [copied, setCopied] = useState(false);
  const [isSimulatingLoad, setIsSimulatingLoad] = useState(false);

  const activeService =
    SERVICES.find((s) => s.title === selectedServiceTitle) || SERVICES[0];

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.demoEmail);
      setCopied(true);
      addToast({
        tone: 'success',
        title: 'Copied to clipboard',
        message: `${SITE_CONFIG.demoEmail} is ready to paste.`
      });
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      addToast({
        tone: 'error',
        title: 'Clipboard unavailable',
        message: `Please copy ${SITE_CONFIG.demoEmail} manually.`
      });
    }
  };

  const triggerSkeletonDemo = () => {
    setIsSimulatingLoad(true);
    window.setTimeout(() => {
      setIsSimulatingLoad(false);
      addToast({
        tone: 'accent',
        title: 'Async state resolved',
        message: 'Loading skeleton transitioned cleanly back to live data.'
      });
    }, 1100);
  };

  return (
    <section
      id="features"
      className="section"
      aria-labelledby="features-heading"
    >
      <div className="container">
        <div className="section-header">
          <div>
            <span className="section-eyebrow">04 / Interactive Lab</span>
            <h2 id="features-heading" className="section-title">
              Built with Modern Frontend.
            </h2>
          </div>
          <p className="section-lead">
            Every visible control performs real work using React hooks, CSS
            custom properties, LocalStorage, Clipboard API, and accessible
            landmarks—zero fake buttons.
          </p>
        </div>

        <div className="features-lab">
          <div>
            <div className="feature-index-grid" style={{ marginBottom: '2rem' }}>
              {INTERACTIVE_FEATURES_LIST.map((item) => (
                <div key={item.num} className="feature-chip">
                  <span className="feature-chip__num">{item.num}</span>
                  <div>
                    <div style={{ fontWeight: 600 }}>{item.name}</div>
                    <div className="text-secondary" style={{ fontSize: '0.78rem' }}>
                      {item.detail}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <h3 style={{ fontSize: 'var(--text-xl)', marginBottom: '1rem' }}>
              Frequently Asked Questions
            </h3>
            <Accordion items={FAQ_ITEMS} defaultOpenId={FAQ_ITEMS[0].id} />
          </div>

          <div className="lab-panel">
            {/* Interactive Service Selector */}
            <div className="lab-panel__block">
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '0.5rem',
                  marginBottom: '0.75rem'
                }}
              >
                <span className="mono text-accent" style={{ fontSize: '0.74rem' }}>
                  INTERACTIVE SERVICE SELECTOR
                </span>
                <span className="badge">Syncs with Contact Form</span>
              </div>

              <label htmlFor="lab-service-select" className="sr-only">
                Choose a service to inspect and pre-fill the contact form
              </label>
              <select
                id="lab-service-select"
                value={activeService.title}
                onChange={(e) => {
                  onSelectService(e.target.value, false);
                  addToast({
                    tone: 'accent',
                    title: 'Service scope updated',
                    message: `"${e.target.value}" pre-selected in the Contact form.`
                  });
                }}
                className="form-control"
                style={{ marginBottom: '0.9rem' }}
              >
                {SERVICES.map((service) => (
                  <option key={service.id} value={service.title}>
                    {service.number} · {service.title}
                  </option>
                ))}
              </select>

              {isSimulatingLoad ? (
                <div aria-busy="true" aria-label="Loading service preview">
                  <div className="skeleton" style={{ height: '18px', width: '60%', marginBottom: '0.6rem' }} />
                  <div className="skeleton" style={{ height: '48px', width: '100%', marginBottom: '0.6rem' }} />
                  <div className="skeleton" style={{ height: '28px', width: '80%' }} />
                </div>
              ) : (
                <div>
                  <p className="text-secondary" style={{ fontSize: 'var(--text-sm)', marginBottom: '0.75rem' }}>
                    {activeService.summary}
                  </p>
                  <div className="tag-list">
                    {activeService.tags.map((tag) => (
                      <span key={tag} className="tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Loading Skeleton + Toast + Theme Controls */}
            <div className="lab-panel__block">
              <span
                className="mono text-secondary"
                style={{ display: 'block', fontSize: '0.74rem', marginBottom: '0.75rem' }}
              >
                LIVE STATE CONTROLS
              </span>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem' }}>
                <Button variant="secondary" size="sm" onClick={triggerSkeletonDemo}>
                  <RefreshCw size={14} aria-hidden="true" />
                  <span>Simulate Skeleton Load</span>
                </Button>

                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => {
                    onToggleTheme();
                    addToast({
                      tone: 'accent',
                      title: 'Theme saved',
                      message: `Switched to ${theme === 'dark' ? 'Light' : 'Dark'} mode in LocalStorage.`
                    });
                  }}
                >
                  <Sparkles size={14} aria-hidden="true" />
                  <span>Theme: {theme === 'dark' ? 'Dark' : 'Light'}</span>
                </Button>

                <Button variant="ghost" size="sm" to="/not-found-demo">
                  <span>Inspect 404 Page</span>
                </Button>
              </div>
            </div>

            {/* Clipboard Copy Demo */}
            <div className="lab-panel__block">
              <span
                className="mono text-secondary"
                style={{ display: 'block', fontSize: '0.74rem', marginBottom: '0.65rem' }}
              >
                CLIPBOARD API DEMO
              </span>
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '0.75rem',
                  padding: '0.85rem 1rem',
                  borderRadius: 'var(--radius-sm)',
                  border: '1px solid var(--border)',
                  backgroundColor: 'var(--bg)'
                }}
              >
                <code className="mono" style={{ fontSize: '0.85rem' }}>
                  {SITE_CONFIG.demoEmail}
                </code>
                <Button variant="primary" size="sm" onClick={handleCopyEmail}>
                  {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
                  <span>{copied ? 'Copied!' : 'Copy Email'}</span>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
