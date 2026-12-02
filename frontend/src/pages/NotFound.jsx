import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { t } from '../utils/translations.js';
import { updateMetaTags } from '../utils/seo.js';

function NotFound({ language }) {
  useEffect(() => {
    updateMetaTags({
      title: t(language, 'pageTitle.notFound'),
      description: t(language, 'meta.home.description'),
      path: '/',
      noindex: true,
    });
  }, [language]);

  return (
    <main>
      <section className="py-5 text-center" style={{ marginTop: '56px' }}>
        <div className="container">
          <p className="display-1 fw-bold text-info mb-0" aria-hidden="true">404</p>
          <h1 className="mb-3">{t(language, 'notFound.title')}</h1>
          <p className="lead mb-4">{t(language, 'notFound.description')}</p>
          <div className="d-flex justify-content-center gap-2 flex-wrap">
            <Link to="/" className="btn btn-info">{t(language, 'notFound.home')}</Link>
            <Link to="/doblajes" className="btn btn-outline-info">{t(language, 'notFound.works')}</Link>
          </div>
        </div>
      </section>
    </main>
  );
}

export default NotFound;
