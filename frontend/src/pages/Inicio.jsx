import { useState, useEffect } from 'react';
import BrandCarousel from '../components/BrandCarousel.jsx';
import AboutSection from '../components/AboutSection.jsx';
import { Link, useLocation } from 'react-router-dom';
import DubCard from '../components/DubCard.jsx';
import VideoEmbed from '../components/VideoEmbed.jsx';
import { t } from '../utils/translations.js';
import { PROFILE } from '../data/profile.js';
import { localePath } from '../utils/locale.js';
import { WORKS_PATH } from '../data/categories.js';
import { updateMetaTags, getPageMeta } from '../utils/seo.js';
import { sortWorks, homePriority } from '../utils/sortWorks.js';
import CarlorenLogo from '../assets/images/CarlorenLogo.svg';
import doblajesData from '../data/doblajes.json';
import Icon from '../components/Icon.jsx';

// Featured works: media priority (video > image > none), then date (year > month > id)
const importantDoblajesData = sortWorks(doblajesData.filter(item => item.important === 1), homePriority);

function Inicio({ language, theme }) {
  const [importantDoblajes] = useState(importantDoblajesData);

  // Set document title and per-page meta tags
  useEffect(() => {
    updateMetaTags(getPageMeta(language, '/'));
  }, [language]);

  // Arriving at a section (the menu's "About me", /#sobre-mi): go there, also
  // when it's clicked again from the same URL (each click is a new location key)
  const { hash, key } = useLocation();
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
  }, [hash, key]);

  return (
    <main id="contenido" tabIndex="-1">
      <section id="inicio" className="hero-section pb-4">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <header>
                <h1 className="visually-hidden">{PROFILE.name} ({PROFILE.alias}) — {t(language, 'home.subtitle')}</h1>
                <img src={CarlorenLogo} alt={PROFILE.alias} width="1866" height="462" className="display-1 mt-4" style={{ width: '100%', height: 'auto', display: 'inline', filter: theme === 'light' ? 'none' : 'invert(1)', marginBottom: '-0.2em' }} />
                <h2 className="display-7 fw-bold fst-italic mt-0 pt-0 mb-4">-Carlos Lorenzo-</h2>
              </header>
              <p className="lead mb-4 text-justify">
                {t(language, 'home.description').split('\n').map((line, index) => (
                  <span key={index}>
                    {line}
                    {index < t(language, 'home.description').split('\n').length - 1 && <><br /></>}
                  </span>
                ))}
              </p>
            </div>
            <div className="col-lg-6  mt-4">
              <div className="hero-image">
                <div className="hero-video rounded-4 shadow-lg w-100">
                  <VideoEmbed
                    src="https://www.youtube.com/embed/yG1fxcG-2FM"
                    title={t(language, 'home.demoTitle')}
                    language={language}
                    hd
                    eager
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Brand carousel below hero section */}
        <BrandCarousel language={language} />

      </section>

      <section id="important-doblajes" className="pt-3 pb-5">
        <div className="container">
          <header>
            <h2 className="text-center mb-5">{t(language, 'home.featuredWorks')}</h2>
          </header>
          <div className="row">
            {importantDoblajes.length === 0 && (
              <div className="col-12">
                <div className="empty-state">
                  <Icon name="inbox" />
                  <p>{t(language, 'common.noFeatured')}</p>
                </div>
              </div>
            )}

            {importantDoblajes.map(item => (
              <DubCard key={item.id} item={item} language={language} />
            ))}
          </div>
          {importantDoblajes.length > 0 && (
            <div className="text-center mt-4">
              <Link className="btn btn-info btn-lg" to={localePath(language, WORKS_PATH)}>
                {t(language, 'home.moreWorks')}
              </Link>
            </div>
          )}
        </div>
      </section>

      <AboutSection language={language} />
    </main>
  );
}

export default Inicio;
