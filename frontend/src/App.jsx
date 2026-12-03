import { Fragment, useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation, useNavigate } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import Inicio from './pages/Inicio.jsx';
import Doblajes from './pages/Doblajes.jsx';
import Contacto from './pages/Contacto.jsx';
import NotFound from './pages/NotFound.jsx';
import ScrollToTop from './components/ScrollToTop.jsx';
import { t } from './utils/translations.js';
import { LANGUAGES, LANGUAGE_KEY, languageFromPath, localePath, stripLanguage } from './utils/locale.js';
import { WORKS_PATH, OLD_WORKS_PATH } from './data/categories.js';

// First thing the keyboard reaches: jumps over the menu to the page's <main>
// (id="contenido"). Moves the focus without adding #contenido to the URL.
const skipToContent = (event) => {
  event.preventDefault();
  document.getElementById('contenido')?.focus();
};

// Old works URLs (/doblajes, /doblajes/series, /en/doblajes…) → /proyectos.
// On the site Netlify already answers them with a 301 (_redirects); this
// covers the dev server and any old link followed inside the app.
function OldWorksRedirect() {
  const { pathname, search } = useLocation();
  const path = pathname.replace(new RegExp(`${OLD_WORKS_PATH}(?=/|$)`), WORKS_PATH);
  return <Navigate to={path + search} replace />;
}

function App() {
  return (
    <Router>
      <Site />
    </Router>
  );
}

function Site() {
  const location = useLocation();
  const navigate = useNavigate();
  // The language comes from the URL: /en/... is English, the rest Spanish
  const language = languageFromPath(location.pathname);

  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'dark';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.setAttribute('lang', language);
  }, [language]);

  // Someone who picked English before and arrives at a Spanish URL gets its
  // English version (only on arrival; English URLs always stay English).
  useEffect(() => {
    if (language === 'es' && localStorage.getItem(LANGUAGE_KEY) === 'en') {
      navigate(localePath('en', location.pathname) + location.search, { replace: true });
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const toggleTheme = () => {
    setTheme(prevTheme => prevTheme === 'light' ? 'dark' : 'light');
  };

  // Same page in the other language, and remember the choice
  const changeLanguage = (next) => {
    localStorage.setItem(LANGUAGE_KEY, next);
    if (next !== language) navigate(localePath(next, stripLanguage(location.pathname)) + location.search);
  };

  return (
    <div className="App">
      <a className="skip-link" href="#contenido" onClick={skipToContent}>
        {t(language, 'nav.skipToContent')}
      </a>
      <Navbar
        theme={theme}
        toggleTheme={toggleTheme}
        language={language}
        changeLanguage={changeLanguage}
      />
      <Routes>
        {LANGUAGES.map(lang => (
          <Fragment key={lang}>
            <Route path={localePath(lang, '/')} element={<Inicio language={language} theme={theme} />} />
            <Route path={localePath(lang, `${WORKS_PATH}/:categoria?`)} element={<Doblajes language={language} />} />
            <Route path={localePath(lang, `${OLD_WORKS_PATH}/*`)} element={<OldWorksRedirect />} />
            <Route path={localePath(lang, '/contacto')} element={<Contacto language={language} />} />
          </Fragment>
        ))}
        <Route path="*" element={<NotFound language={language} />} />
      </Routes>
      <Footer language={language} theme={theme} />
      <ScrollToTop language={language} />
    </div>
  );
}

export default App;
