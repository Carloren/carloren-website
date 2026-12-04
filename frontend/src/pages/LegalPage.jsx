import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import RichText from '../components/RichText.jsx';
import { updateMetaTags, getPageMeta } from '../utils/seo.js';
import { legalContent } from '../utils/legal.js';

// The legal pages (utils/legal.js): privacy and cookies, linked from the
// footer and from YouTube thumbnails (#youtube), and the legal notice.
function LegalPage({ language, path, textKey }) {
  const { hash } = useLocation();
  const content = legalContent(language, textKey);

  // Set document title and per-page meta tags
  useEffect(() => {
    updateMetaTags(getPageMeta(language, path));
  }, [language, path]);

  // Arriving at a section (#youtube): open there; otherwise at the top
  useEffect(() => {
    const target = hash && document.getElementById(hash.slice(1));
    if (target) target.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [hash, path]);

  return (
    <main id="contenido" tabIndex="-1">
      <section className="legal-page py-5" style={{ marginTop: '56px' }}>
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <header className="mb-4">
                <h1>{content.title}</h1>
                <p className="page-updated">{content.updated}</p>
              </header>
              {content.sections.map(({ id, title, blocks }) => (
                <section key={id} id={id} className="mb-4" aria-labelledby={`${id}-title`}>
                  <h2 id={`${id}-title`} className="h4">{title}</h2>
                  {blocks.map((block, i) => (Array.isArray(block) ? (
                    <ul key={i}>
                      {block.map((item) => <li key={item}><RichText text={item} language={language} /></li>)}
                    </ul>
                  ) : (
                    <p key={i}><RichText text={block} language={language} /></p>
                  )))}
                </section>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default LegalPage;
