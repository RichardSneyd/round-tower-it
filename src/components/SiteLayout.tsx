import { useEffect, useState, type ReactNode } from 'react';
import {
  ArrowRight,
  Moon,
  Mail,
  MapPin,
  Menu,
  Phone,
  Sun,
  X,
} from 'lucide-react';
import { Link, NavLink, useLocation } from 'react-router-dom';

const links = [
  { to: '/services', label: 'Support plans' },
  { to: '/services#other-services', label: 'Other services' },
  { to: '/contact', label: 'Contact' },
];

function Brand({
  inverted = false,
  darkMode = false,
}: {
  inverted?: boolean;
  darkMode?: boolean;
}) {
  const lightMark = inverted || darkMode;
  const tierColor = lightMark ? '#dceae3' : '#102c2b';
  const doorColor = inverted ? '#102622' : darkMode ? '#172320' : '#fff';

  return (
    <span className="brand">
      <svg
        aria-hidden="true"
        className="brand-mark"
        viewBox="0 0 44 56"
        fill="none"
      >
        <path d="M22 2 13 15h18L22 2Z" fill="#14877b" />
        <circle cx="22" cy="2" r="1.5" fill="#e1a34b" />
        <rect x="13" y="17" width="18" height="7" rx="1.5" fill={tierColor} />
        <circle cx="16.5" cy="20.5" r="1.3" fill="#e1a34b" />
        <rect x="12" y="26" width="20" height="7.5" rx="1.5" fill={tierColor} />
        <circle cx="15.8" cy="29.75" r="1.3" fill="#e1a34b" />
        <rect x="11" y="35.5" width="22" height="7.5" rx="1.5" fill={tierColor} />
        <circle cx="15" cy="39.25" r="1.3" fill="#14877b" />
        <path d="M10 45h24v7a2 2 0 0 1-2 2H12a2 2 0 0 1-2-2v-7Z" fill={tierColor} />
        <path d="M19.5 54v-4.5a2.5 2.5 0 0 1 5 0V54h-5Z" fill={doorColor} />
      </svg>
      <span className="brand-copy">
        <span className={inverted ? 'brand-name brand-name-light' : 'brand-name'}>
          Round Tower <span>IT</span>
        </span>
        <span className="brand-tagline">Managed IT · Cybersecurity · Microsoft 365</span>
      </span>
    </span>
  );
}

export function SiteLayout({ children }: { children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const savedTheme = window.localStorage.getItem('roundtower-theme');
    if (savedTheme === 'light' || savedTheme === 'dark') return savedTheme;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });
  const { pathname, hash } = useLocation();

  useEffect(() => {
    setMenuOpen(false);
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [pathname, hash]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem('roundtower-theme', theme);
  }, [theme]);

  return (
    <div className="site">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="site-header">
        <div className="topbar">
          <div className="container topbar-inner">
            <span><MapPin size={14} /> Based in Ardmore, serving Waterford & East Cork</span>
            <div className="topbar-contact">
              <a className="topbar-phone" href="tel:+353851620158"><Phone size={14} /> 085 162 0158</a>
              <a className="topbar-email" href="mailto:info@roundtowerit.ie"><Mail size={14} /> info@roundtowerit.ie</a>
            </div>
          </div>
        </div>
        <div className="container nav-row">
          <Link className="brand-link" to="/" aria-label="Round Tower IT home">
            <Brand darkMode={theme === 'dark'} />
          </Link>
          <nav className="desktop-nav" aria-label="Main navigation">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) => {
                  const hashMatches = link.to === '/services#other-services'
                    ? hash === '#other-services'
                    : link.to !== '/services' || hash !== '#other-services';
                  return isActive && hashMatches ? 'nav-link active' : 'nav-link';
                }}
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
          <button
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            className="theme-toggle"
            onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
            title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            type="button"
          >
            {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
          </button>
          <Link className="button button-primary nav-cta" to="/services">
            Compare plans <ArrowRight size={16} />
          </Link>
          <button
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            type="button"
          >
            {menuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>
        {menuOpen && (
          <nav className="mobile-nav" aria-label="Mobile navigation">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) => {
                  const hashMatches = link.to === '/services#other-services'
                    ? hash === '#other-services'
                    : link.to !== '/services' || hash !== '#other-services';
                  return isActive && hashMatches ? 'mobile-nav-link active' : 'mobile-nav-link';
                }}
              >
                {link.label}
              </NavLink>
            ))}
            <button
              aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
              className="theme-toggle mobile-theme-toggle"
              onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
              type="button"
            >
              {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
              {theme === 'light' ? 'Dark mode' : 'Light mode'}
            </button>
            <Link className="button button-primary mobile-cta" to="/services">
              Compare support plans <ArrowRight size={16} />
            </Link>
            <a className="mobile-email" href="tel:+353851620158"><Phone size={15} /> 085 162 0158</a>
            <a className="mobile-email" href="mailto:info@roundtowerit.ie">info@roundtowerit.ie</a>
          </nav>
        )}
      </header>
      <main id="main-content">{children}</main>
      <footer className="site-footer">
        <div className="container footer-grid">
          <div className="footer-about">
            <Link className="brand-link" to="/"><Brand inverted /></Link>
            <p>
              Local managed IT, cybersecurity and Microsoft 365 support, with
              website, network, software and training services when your
              business needs them.
            </p>
            <span className="availability"><i /> Supporting the N25 corridor</span>
          </div>
          <div>
            <h2>Explore</h2>
            <ul className="footer-links">
              {links.map((link) => (
                <li key={link.to}><Link to={link.to}>{link.label}</Link></li>
              ))}
              <li><Link to="/training">IT training</Link></li>
              <li><Link to="/coverage">Coverage</Link></li>
            </ul>
          </div>
          <div>
            <h2>Local coverage</h2>
            <p>Ardmore · Youghal · Dungarvan<br />Cappoquin · Lismore · Midleton</p>
            <Link className="footer-more" to="/coverage">Explore the service area <ArrowRight size={14} /></Link>
          </div>
          <div>
            <h2>Get in touch</h2>
            <p>Ardmore, Co. Waterford<br />Ireland</p>
            <a className="footer-email" href="mailto:info@roundtowerit.ie">
              <Mail size={15} /> info@roundtowerit.ie
            </a>
            <a className="footer-email" href="tel:+353851620158">
              <Phone size={15} /> 085 162 0158
            </a>
          </div>
        </div>
        <div className="container footer-bottom">
          <span>© {new Date().getFullYear()} Round Tower IT</span>
          <span>Ardmore, Co. Waterford · Serving West Waterford & East Cork</span>
        </div>
      </footer>
    </div>
  );
}
