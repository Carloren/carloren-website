import { useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
// Only Bootstrap's collapse plugin is needed here (mobile menu); importing it
// also enables its data-bs-toggle="collapse" behaviour.
import Collapse from 'bootstrap/js/dist/collapse';
import { t } from '../utils/translations.js';
import { localePath, stripLanguage } from '../utils/locale.js';
import { WORKS_PATH } from '../data/categories.js';
import { ABOUT_ID } from '../utils/about.js';
import TitleLogo from '../assets/images/TitleLogo.svg';
import flagEs from '../assets/flags/es.svg';
import flagEn from '../assets/flags/en.svg';

function Navbar({ theme, toggleTheme, language, changeLanguage }) {
  const location = useLocation();
  const navbarCollapseRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      const navbar = document.getElementById('mainNavbar');
      if (navbar) {
        if (window.scrollY > 50) {
          navbar.style.boxShadow = '0 4px 6px rgba(0,0,0,0.1)';
        } else {
          navbar.style.boxShadow = '0 2px 4px rgba(0,0,0,.1)';
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      const navbarCollapse = navbarCollapseRef.current;
      const navbarToggler = document.querySelector('.navbar-toggler');

      if (navbarCollapse &&
        navbarCollapse.classList.contains('show') &&
        !navbarCollapse.contains(event.target) &&
        !navbarToggler.contains(event.target)) {
        // Collapse the navbar
        Collapse.getOrCreateInstance(navbarCollapse, { toggle: false }).hide();
      }

      // Close dropdown when clicking outside
      const dropdown = document.querySelector('.dropdown-menu.show');
      if (dropdown && !dropdown.contains(event.target) && !dropdown.previousElementSibling?.contains(event.target)) {
        dropdown.classList.remove('show');
        const toggle = dropdown.previousElementSibling;
        if (toggle) toggle.setAttribute('aria-expanded', 'false');
      }
    };

    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  // Exact match for "/", prefix match otherwise (/proyectos/audiolibros → Proyectos),
  // in either language (/en/proyectos → Proyectos)
  const currentPath = stripLanguage(location.pathname);
  const isActive = (path) => path === '/'
    ? currentPath === '/'
    : currentPath === path || currentPath.startsWith(`${path}/`);
  // "About me" is a section of the home page (/#sobre-mi): active instead of Inicio
  const onAbout = isActive('/') && location.hash === `#${ABOUT_ID}`;

  const handleNavLinkClick = () => {
    const navbarCollapse = navbarCollapseRef.current;
    if (navbarCollapse && navbarCollapse.classList.contains('show')) {
      Collapse.getOrCreateInstance(navbarCollapse, { toggle: false }).hide();
    }
  };

  const handleDropdownToggle = (event) => {
    event.preventDefault();
    const dropdown = event.currentTarget;
    const dropdownMenu = dropdown.nextElementSibling;

    if (dropdownMenu) {
      const isOpen = dropdownMenu.classList.contains('show');

      // Close all other dropdowns first
      document.querySelectorAll('.dropdown-menu.show').forEach(menu => {
        if (menu !== dropdownMenu) {
          menu.classList.remove('show');
          const toggle = menu.previousElementSibling;
          if (toggle) toggle.setAttribute('aria-expanded', 'false');
        }
      });

      // Toggle current dropdown
      if (isOpen) {
        dropdownMenu.classList.remove('show');
        dropdown.setAttribute('aria-expanded', 'false');
      } else {
        dropdownMenu.classList.add('show');
        dropdown.setAttribute('aria-expanded', 'true');
      }
    }
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light fixed-top" id="mainNavbar">
      <div className="container">
        <Link className="navbar-brand" to={localePath(language, '/')}>
          <img
            className='navbar-logo'
            src={TitleLogo}
            alt="Carloren"
          />
          {/* <strong>CARLOREN</strong> */}
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false" // Bootstrap's collapse keeps it up to date
          aria-label={t(language, 'nav.menu')}
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav" ref={navbarCollapseRef}>
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <Link
                className={`nav-link ${isActive('/') && !onAbout ? 'active' : ''}`}
                to={localePath(language, '/')}
                onClick={handleNavLinkClick}
              >
                {t(language, 'nav.inicio')}
              </Link>
            </li>
            <li className="nav-item">
              <Link
                className={`nav-link ${isActive(WORKS_PATH) ? 'active' : ''}`}
                to={localePath(language, WORKS_PATH)}
                onClick={handleNavLinkClick}
              >
                {t(language, 'nav.doblajes')}
              </Link>
            </li>
            <li className="nav-item">
              <Link
                className={`nav-link ${onAbout ? 'active' : ''}`}
                to={`${localePath(language, '/')}#${ABOUT_ID}`}
                onClick={handleNavLinkClick}
              >
                {t(language, 'nav.sobreMi')}
              </Link>
            </li>
            <li className="nav-item">
              <Link
                className={`nav-link ${isActive('/contacto') ? 'active' : ''}`}
                to={localePath(language, '/contacto')}
                onClick={handleNavLinkClick}
              >
                {t(language, 'nav.contacto')}
              </Link>
            </li>
            <li className="nav-item dropdown">
              <button
                className="btn btn-link nav-link dropdown-toggle"
                id="languageDropdown"
                onClick={handleDropdownToggle}
                aria-expanded="false"
                aria-label={`${t(language, 'nav.language')}: ${language.toUpperCase()}`}
                type="button"
              >
                {language === 'es' ? (
                  <>
                    <img src={flagEs} alt="" className="flag-icon" />
                    ES
                  </>
                ) : (
                  <>
                    <img src={flagEn} alt="" className="flag-icon" />
                    EN
                  </>
                )}
              </button>
              <ul className="dropdown-menu" aria-labelledby="languageDropdown" data-bs-theme={theme}>
                <li>
                  <button
                    className={`dropdown-item ${language === 'es' ? 'active' : ''}`}
                    onClick={() => {
                      changeLanguage('es');
                      handleNavLinkClick();
                    }}
                  >
                    <img src={flagEs} alt="" className="flag-icon" />
                    Español
                  </button>
                </li>
                <li>
                  <button
                    className={`dropdown-item ${language === 'en' ? 'active' : ''}`}
                    onClick={() => {
                      changeLanguage('en');
                      handleNavLinkClick();
                    }}
                  >
                    <img src={flagEn} alt="" className="flag-icon" />
                    English
                  </button>
                </li>
              </ul>
            </li>
            <li className="nav-item">
              <button
                className="btn btn-link nav-link"
                onClick={toggleTheme}
                aria-label={t(language, theme === 'dark' ? 'nav.lightTheme' : 'nav.darkTheme')}
              >
                <i className={`bi ${theme === 'dark' ? 'bi-moon-fill' : 'bi-sun-fill'}`} aria-hidden="true"></i>
              </button>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
