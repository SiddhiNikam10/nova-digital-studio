import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowUp, ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';

export function Footer() {
  const currentYear = new Date().getFullYear();
  const location = useLocation();
  const navigate = useNavigate();

  const handleSectionLink = (event, id) => {
    event.preventDefault();
    if (location.pathname === '/') {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate(`/#${id}`);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div>
            <div className="brand-mark" style={{ marginBottom: '0.85rem' }}>
              <svg width="26" height="26" viewBox="0 0 64 64" fill="none" aria-hidden="true">
                <rect width="64" height="64" rx="14" fill="var(--bg)" stroke="var(--border-strong)" strokeWidth="2" />
                <path d="M16 46V18H23.5L40.5 38.5V18H48V46H40.5L23.5 25.5V46H16Z" fill="var(--text-primary)" />
                <circle cx="48" cy="18" r="5" fill="var(--accent)" />
              </svg>
              <span>{SITE_CONFIG.name}</span>
            </div>
            <p className="text-secondary" style={{ fontSize: 'var(--text-sm)', maxWidth: '34ch', marginBottom: '1rem' }}>
              {SITE_CONFIG.tagline}
            </p>
            <span className="badge">PORTFOLIO DEMONSTRATION PROJECT</span>
          </div>

          <div>
            <h2 className="footer__heading">Navigation</h2>
            <ul className="footer__links">
              {SITE_CONFIG.navItems.map((item) => (
                <li key={item.id}>
                  <a href={item.path} onClick={(e) => handleSectionLink(e, item.id)}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="footer__heading">Routes & Demos</h2>
            <ul className="footer__links">
              <li>
                <Link to="/projects">All Case Studies</Link>
              </li>
              <li>
                <Link to="/projects/aurel">AUREL Case Study</Link>
              </li>
              <li>
                <Link to="/projects/vertex">VERTEX Case Study</Link>
              </li>
              <li>
                <Link to="/not-found-demo">Custom 404 Page</Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="footer__heading">Contact & Profiles</h2>
            <ul className="footer__links">
              <li>
                <a
                  href={`mailto:${SITE_CONFIG.demoEmail}`}
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}
                >
                  <Mail size={14} aria-hidden="true" />
                  <span>{SITE_CONFIG.demoEmail}</span>
                </a>
              </li>
              {SITE_CONFIG.socials.map((social) => {
                const Icon = social.id === 'github' ? Github : Linkedin;
                return (
                  <li key={social.id}>
                    <a
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}
                    >
                      <Icon size={14} aria-hidden="true" />
                      <span>{social.label}</span>
                      <ArrowUpRight size={13} aria-hidden="true" />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <p>
            © {currentYear} {SITE_CONFIG.name}. Built with React, Vite & CSS3 as a frontend engineering showcase.
          </p>
          <button
            type="button"
            onClick={scrollToTop}
            className="btn btn--ghost btn--sm"
            aria-label="Scroll back to top of page"
          >
            <span>Back to top</span>
            <ArrowUp size={14} aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
