import { useState, useEffect, useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import DubCard from '../components/DubCard.jsx';
import NotFound from './NotFound.jsx';
import { t } from '../utils/translations.js';
import { updateMetaTags, getPageMeta } from '../utils/seo.js';
import { sortWorks, featuredPriority } from '../utils/sortWorks.js';
import { hasMedia, workCharacter, searchTerms, matchesSearch } from '../utils/works.js';
import doblajesData from '../data/doblajes.json';
import { CATEGORIES, WORKS_PATH } from '../data/categories.js';
import { localePath } from '../utils/locale.js';
import { PROFILE } from '../data/profile.js';

// Each category tab has its own URL (/proyectos/<slug>, data/categories.js);
// /proyectos shows the first one.
function DoblajesPage({ language }) {
  const { categoria } = useParams();
  const isLanding = categoria === undefined;
  const category = isLanding ? CATEGORIES[0] : CATEGORIES.find(c => c.slug === categoria);

  if (!category) return <NotFound language={language} />;
  return <Doblajes language={language} category={category} isLanding={isLanding} />;
}

function Doblajes({ language, category, isLanding }) {
  const activeCategory = category.key;
  const [contador, setContador] = useState(0);
  const [sortByImportant, setSortByImportant] = useState(true);
  const [query, setQuery] = useState('');
  const terms = searchTerms(query);
  const searching = terms.length > 0;

  // Opening another category tab starts without a search
  useEffect(() => setQuery(''), [activeCategory]);

  // Set document title and per-page meta tags (/proyectos keeps the general ones)
  useEffect(() => {
    updateMetaTags(getPageMeta(language, isLanding ? WORKS_PATH : `${WORKS_PATH}/${category.slug}`));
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

  // The category's works, or with a search the matches in every category.
  // "Destacados": priority first, then date. "Año": date only (year > month > id).
  const searchKey = terms.join(' ');
  const works = useMemo(() => {
    const pool = searchKey
      ? doblajesData.filter(item => matchesSearch(item, searchKey.split(' ')))
      : doblajesData.filter(item => item.category === activeCategory);
    return sortWorks(pool, sortByImportant ? featuredPriority : undefined);
  }, [activeCategory, sortByImportant, searchKey]);

  // Works with a video or image get a card; the rest a line in the compact list
  const cardWorks = works.filter(hasMedia);
  const listWorks = works.filter(item => !hasMedia(item));

  return (
    <main id="contenido" tabIndex="-1">
      <section id="doblajes" className="py-5" style={{ marginTop: '56px' }}>
        <div className="container">
          <header>
            <h1 className="text-center">{t(language, 'doblajes.title')}</h1>
            <p className="text-center mb-5 h4"><a className="link-info text-decoration-none" href={PROFILE.eldoblaje} target="_blank" rel="noopener">{t(language, 'doblajes.subtitle')}</a></p>
          </header>

          {/* Category Navigation */}
          <nav className="mb-4" aria-label={t(language, 'doblajes.categoriesLabel')}>
            <ul className="nav nav-pills justify-content-center">
              {CATEGORIES.map(({ key, slug }) => {
                const isActive = key === activeCategory;
                return (
                  <li key={key} className="nav-item">
                    <Link
                      to={localePath(language, `${WORKS_PATH}/${slug}`)}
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

          {/* Search in every category, by title or character */}
          <div className="work-search mx-auto mb-3" role="search">
            <label htmlFor="work-search" className="visually-hidden">{t(language, 'doblajes.search.label')}</label>
            <div className="input-group">
              <span className="input-group-text"><i className="bi bi-search" aria-hidden="true"></i></span>
              <input
                id="work-search"
                type="search"
                className="form-control"
                placeholder={t(language, 'doblajes.search.placeholder')}
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                autoComplete="off"
              />
            </div>
          </div>

          <p className="text-center mb-4" aria-live="polite">
            {searching
              ? <><strong>{works.length}</strong> {t(language, works.length === 1 ? 'doblajes.search.result' : 'doblajes.search.results')}</>
              : <>{t(language, 'doblajes.count')} <strong>{contador}</strong> {t(language, `doblajes.countSuffix.${activeCategory}`)}</>}
          </p>

          {/* Sort Controls */}
          <div className="d-flex justify-content-center mb-5">
            <p className="me-3 align-self-center mb-0">{t(language, 'doblajes.sortBy')}</p>
            <div className="btn-group" role="group" aria-label={t(language, 'doblajes.sortLabel')}>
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
            {works.length === 0 && (
              <div className="col-12">
                <div className="empty-state">
                  <i className="bi bi-inbox" aria-hidden="true"></i>
                  <p>{t(language, searching ? 'doblajes.search.none' : 'common.noResults')}</p>
                </div>
              </div>
            )}

            {cardWorks.map(item => (
              <DubCard key={item.id} item={item} language={language} />
            ))}
          </div>

          {/* Works without video or image: a compact list instead of empty cards */}
          {listWorks.length > 0 && (
            <section className="compact-works" aria-labelledby="compact-works-title">
              <h2 id="compact-works-title" className={cardWorks.length ? 'h4 text-center mb-4' : 'visually-hidden'}>
                {t(language, 'doblajes.moreWorks')}
              </h2>
              <ul className="compact-works-list">
                {listWorks.map(item => (
                  <li key={item.id}>
                    <span className="compact-works-title">{item.title}</span>
                    <span className="compact-works-meta">
                      <em>{workCharacter(item, language)}</em>
                      <span className="badge bg-info ms-2">{item.year}</span>
                      {searching && <span className="badge bg-secondary ms-1">{t(language, `doblajes.categories.${item.category}`)}</span>}
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          )}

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
