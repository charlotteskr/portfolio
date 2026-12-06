import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import LanguageToggle from './LanguageToggle';
import { useT } from '../i18n/LanguageProvider';

// Rutene er de samme på begge språk — adressene er delt og indeksert, så det
// er bare lenketeksten som oversettes.
const links = [
  { to: '/#hjem', no: 'hjem', en: 'home' },
  { to: '/om', no: 'om', en: 'about' },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const t = useT();

  // Lukk mobilmenyen når man navigerer.
  useEffect(() => {
    setOpen(false);
  }, [location.pathname, location.hash]);

  // Lås scroll i bakgrunnen mens menyen er åpen.
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <>
      <div id="navContainer">
        <nav id="navbar">
          <ul className="nav-links">
            {links.map((link) => (
              <li key={link.to}>
                <Link to={link.to}>{t(link.no, link.en)}</Link>
              </li>
            ))}
          </ul>

          {/* Språkvalget ligger i selve nav-linja, ikke bare i mobilmenyen, så
              det er like tilgjengelig i alle bredder. */}
          <LanguageToggle />

          <button
            className={`hamburger${open ? ' open' : ''}`}
            id="hamburger"
            aria-label={t('Meny', 'Menu')}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </nav>
      </div>

      <div className={`mobile-menu${open ? ' open' : ''}`} id="mobileMenu">
        {links.map((link) => (
          <Link key={link.to} to={link.to} className="mobile-link" onClick={() => setOpen(false)}>
            {t(link.no, link.en)}
          </Link>
        ))}
      </div>
    </>
  );
}
