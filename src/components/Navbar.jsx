import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { Button } from './Button';
import { ThemeToggle } from './ThemeToggle';

export function Navbar({ theme, onToggleTheme, isScrolled }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const location = useLocation();
  const navigate = useNavigate();

  const isHomePage = location.pathname === '/';

  // Track active section on Home page using IntersectionObserver
  useEffect(() => {
    if (!isHomePage) {
      setActiveSection(location.pathname.startsWith('/projects') ? 'work' : '');
      return undefined;
    }

    const sectionIds = ['home', 'about', 'services', 'work', 'contact'];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!elements.length || typeof IntersectionObserver === 'undefined') {
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-35% 0px -45% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isHomePage, location.pathname]);

  // Close mobile menu on Escape and lock body scroll while open
  useEffect(() => {
    if (!menuOpen) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  const handleNavClick = (event, itemId) => {
    event.preventDefault();
    setMenuOpen(false);

    if (isHomePage) {
      const target = document.getElementById(itemId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        setActiveSection(itemId);
        return;
      }
    }

    navigate(`/#${itemId}`);
  };

  return (
    <header className={`navbar ${isScrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        <a
          href="/#home"
          onClick={(e) => handleNavClick(e, 'home')}
          className="brand-mark"
          aria-label="NOVA Digital Studio Home"
        >
          <svg width="28" height="28" viewBox="0 0 64 64" fill="none" aria-hidden="true">
            <rect width="64" height="64" rx="14" fill="var(--surface-elevated)" stroke="var(--border-strong)" strokeWidth="2" />
            <path d="M16 46V18H23.5L40.5 38.5V18H48V46H40.5L23.5 25.5V46H16Z" fill="var(--text-primary)" />
            <circle cx="48" cy="18" r="5" fill="var(--accent)" />
          </svg>
          <span>NOVA</span>
          <span className="brand-mark__sub">Digital Studio</span>
        </a>

        <nav className="navbar__links" aria-label="Primary navigation">
          {SITE_CONFIG.navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.path}
                onClick={(e) => handleNavClick(e, item.id)}
                className={`navbar__link ${isActive ? 'navbar__link--active' : ''}`}
                aria-current={isActive ? 'page' : undefined}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="navbar__actions">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />

          <Button
            variant="primary"
            size="sm"
            className="navbar__cta"
            href="/#contact"
            onClick={(e) => handleNavClick(e, 'contact')}
          >
            <span>Start a Project</span>
            <ArrowUpRight size={15} aria-hidden="true" />
          </Button>

          <button
            type="button"
            className="navbar__burger"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <>
          <div
            className="mobile-menu-backdrop"
            aria-hidden="true"
            onClick={() => setMenuOpen(false)}
          />
          <nav
            id="mobile-nav-drawer"
            className="mobile-menu"
            aria-label="Mobile navigation"
          >
            <ul className="mobile-menu__list">
              {SITE_CONFIG.navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={item.path}
                      onClick={(e) => handleNavClick(e, item.id)}
                      className={`mobile-menu__link ${isActive ? 'mobile-menu__link--active' : ''}`}
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight size={16} aria-hidden="true" />
                    </a>
                  </li>
                );
              })}
            </ul>
            <Button
              variant="primary"
              className="btn--lg"
              style={{ width: '100%' }}
              href="/#contact"
              onClick={(e) => handleNavClick(e, 'contact')}
            >
              <span>Start a Project</span>
              <ArrowUpRight size={17} aria-hidden="true" />
            </Button>
          </nav>
        </>
      )}
    </header>
  );
}
