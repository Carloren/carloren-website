import { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import DubCard from '../components/DubCard.jsx';
import NotFound from './NotFound.jsx';
import { t } from '../utils/translations.js';
import { updateMetaTags } from '../utils/seo.js';
import { sortWorks, featuredPriority } from '../utils/sortWorks.js';
import doblajesData from '../data/doblajes.json';

// Each category tab has its own URL (/doblajes/<slug>); /doblajes shows the
// first one. A new slug must also be added to netlify.toml and sitemap.xml.
const CATEGORIES = [
  { key: 'Series', slug: 'series' },
  { key: 'Películas', slug: 'peliculas' },
  { key: 'Documentales', slug: 'documentales' },
  { key: 'Locuciones', slug: 'locuciones' },
  { key: 'Audiolibros', slug: 'audiolibros' },
  { key: 'Videojuegos', slug: 'videojuegos' },
];

function DoblajesPage({ language }) {
  const { categoria } = useParams();
  const isLanding = categoria === undefined;
  const category = isLanding ? CATEGORIES[0] : CATEGORIES.find(c => c.slug === categoria);

  if (!category) return <NotFound language={language} />;
  return <Doblajes language={language} category={category} isLanding={isLanding} />;
}

function Doblajes({ language, category, isLanding }) {
  const activeCategory = category.key;
  const [doblajes, setDoblajes] = useState([]);
  const [contador, setContador] = useState(0);
  const [sortByImportant, setSortByImportant] = useState(true);

  // Set document title and per-page meta tags (/doblajes keeps the general ones)
  useEffect(() => {
    updateMetaTags(isLanding ? {
      title: t(language, 'pageTitle.doblajes'),
      description: t(language, 'meta.doblajes.description'),
      path: '/doblajes',
    } : {
      title: `Carloren - ${t(language, `doblajes.categories.${category.key}`)}`,
      description: t(language, `meta.doblajesCategory.${category.key}`),
      path: `/doblajes/${category.slug}`,
    });
  }, [language, category, isLanding]);

  // Counter animation. It depends only on the category (not on the sorted list),
  // so switching between "Destacados" and "Año" doesn't restart it.
  useEffect(() => {
    // Function to extract base title (removing season/part indicators)
    const getBaseTitle = (title) => {
      // Remove common season/part patterns like T1, T2, S1, S2, Season X, Part X, etc.
      return title.replace(/\s+(T\d+|S\d+|Season\s+\d+|Part\s+\d+|Temporada\s+\d+|Parte\s+\d+)$/i, '').trim();
    };

    // Count unique base titles
    const uniqueTitles = new Set();
    doblajesData
      .filter(item => item.category === activeCategory)
      .forEach(item => uniqueTitles.add(getBaseTitle(item.title)));

    let count = 0;
    let length = uniqueTitles.size;

    // Calculate interval to make the animation last 1.5 seconds
    const animationDuration = 1500;
    const intervalTime = length > 0 ? animationDuration / length : 50;

    const interval = setInterval(() => {
      if (count <= length) {
        setContador(count);
        count++;
      } else {
        clearInterval(interval);
      }
    }, intervalTime);

    return () => clearInterval(interval);
  }, [activeCategory]);

  // "Destacados": priority first, then date. "Año": date only (year > month > id).
  useEffect(() => {
    const filtered = doblajesData.filter(item => item.category === activeCategory);
    setDoblajes(sortWorks(filtered, sortByImportant ? featuredPriority : undefined));
  }, [activeCategory, sortByImportant]);

  return (
    <main>
      <section id="doblajes" className="py-5" style={{ marginTop: '56px' }}>
        <div className="container">
          <header>
            <h1 className="text-center">{t(language, 'doblajes.title')}</h1>
            <p className="text-center mb-5 h4"><a className="link-info text-decoration-none" href="https://www.eldoblaje.com/datos/FichaActorDoblaje.asp?id=180068&Orden=A" target="_blank" rel="noopener">{t(language, 'doblajes.subtitle')}</a></p>
          </header>

          {/* Category Navigation */}
          <nav className="mb-4" aria-label="Categorías de trabajos">
            <ul className="nav nav-pills justify-content-center">
              {CATEGORIES.map(({ key, slug }) => {
                const isActive = key === activeCategory;
                return (
                  <li key={key} className="nav-item">
                    <Link
                      to={`/doblajes/${slug}`}
                      className={`nav-link ${isActive ? 'active' : ''}`}
                      aria-current={isActive ? 'page' : undefined}
                    >
                      {t(language, `doblajes.categories.${key}`)}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <p className="text-center mb-4">{t(language, 'doblajes.count')} <strong>{contador}</strong> {t(language, `doblajes.countSuffix.${activeCategory}`)}</p>

          {/* Sort Controls */}
          <div className="d-flex justify-content-center mb-5">
            <p className="me-3 align-self-center mb-0">{t(language, 'doblajes.sortBy')}</p>
            <div className="btn-group" role="group" aria-label="Opciones de ordenamiento">
              <button
                type="button"
                className={`btn ${sortByImportant ? 'btn-info' : 'btn-outline-info'}`}
                onClick={() => setSortByImportant(true)}
                aria-pressed={sortByImportant}
              >
                {t(language, 'doblajes.sortOptions.important')}
              </button>
              <button
                type="button"
                className={`btn ${!sortByImportant ? 'btn-info' : 'btn-outline-info'}`}
                onClick={() => setSortByImportant(false)}
                aria-pressed={!sortByImportant}
              >
                {t(language, 'doblajes.sortOptions.year')}
              </button>
            </div>
          </div>

          {/* Works Grid */}
          <div className="row">
            {doblajes.length === 0 && (
              <div className="col-12">
                <div className="empty-state">
                  <i className="bi bi-inbox" aria-hidden="true"></i>
                  <p>{t(language, 'common.noResults')}</p>
                </div>
              </div>
            )}

            {doblajes.map(item => (
              <DubCard key={item.id} item={item} language={language} />
            ))}
          </div>

          {/* Full portfolio index across all categories. Kept visible to
              screen readers (and search engine crawlers) even though only
              the active category tab is shown above — the tabs otherwise
              hide every other category's work from anyone who can't click. */}
          <section className="visually-hidden">
            <h2>{t(language, 'doblajes.fullListTitle')}</h2>
            <ul>
              {doblajesData.map(item => (
                <li key={`full-${item.id}`}>
                  {item.title} — {t(language, `doblajes.categories.${item.category}`)} ({item.year})
                  {item.mainCharacter ? ` — ${item.mainCharacter}` : ''}
                </li>
              ))}
            </ul>
          </section>
        </div>
      </section>
    </main>
  );
}

export default DoblajesPage;
