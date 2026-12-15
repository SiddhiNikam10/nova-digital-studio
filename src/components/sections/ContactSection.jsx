import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail } from 'lucide-react';
import { SITE_CONFIG } from '../../config/site';
import { useToast } from '../../context/ToastContext';
import { Button } from '../Button';
import { ContactForm } from '../ContactForm';

export function ContactSection({ preselectedService }) {
  const { addToast } = useToast();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.demoEmail);
      setCopied(true);
      addToast({
        tone: 'success',
        title: 'Email copied',
        message: `${SITE_CONFIG.demoEmail} copied to clipboard.`
      });
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      addToast({
        tone: 'error',
        title: 'Copy failed',
        message: 'Clipboard access blocked—use the mailto link instead.'
      });
    }
  };

  return (
    <section id="contact" className="section" aria-labelledby="contact-heading">
      <div className="container">
        <div className="contact-layout">
          <div>
            <span className="section-eyebrow">08 / Start a Conversation</span>
            <h2 id="contact-heading" className="section-title" style={{ marginBottom: '1.25rem' }}>
              Have an idea? Let&apos;s make it happen.
            </h2>
            <p className="text-secondary" style={{ maxWidth: '48ch', marginBottom: '1.5rem' }}>
              Test the validated project inquiry form, switch services to see
              live scope updates, or connect a serverless endpoint via{' '}
              <code>VITE_CONTACT_ENDPOINT</code> when deploying to production.
            </p>

            <div className="email-copy-box">
              <div>
                <div className="mono text-muted" style={{ fontSize: '0.7rem', marginBottom: '0.2rem' }}>
                  DEMO STUDIO EMAIL
                </div>
                <a
                  href={`mailto:${SITE_CONFIG.demoEmail}`}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    fontFamily: 'var(--font-display)',
                    fontWeight: 600
                  }}
                >
                  <Mail size={16} className="text-accent" aria-hidden="true" />
                  <span>{SITE_CONFIG.demoEmail}</span>
                </a>
              </div>

              <Button variant="secondary" size="sm" onClick={handleCopyEmail}>
                {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </Button>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
              {SITE_CONFIG.socials.map((social) => {
                const Icon = social.id === 'github' ? Github : Linkedin;
                return (
                  <Button
                    key={social.id}
                    variant="ghost"
                    size="sm"
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Icon size={15} aria-hidden="true" />
                    <span>{social.label}</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </Button>
                );
              })}
            </div>
          </div>

          <ContactForm preselectedService={preselectedService} />
        </div>
      </div>
    </section>
  );
}
