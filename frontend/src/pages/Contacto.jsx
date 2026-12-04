import { useEffect } from 'react';
import { t } from '../utils/translations.js';
import { updateMetaTags, getPageMeta } from '../utils/seo.js';
import { PROFILE } from '../data/profile.js';
import { fillText } from '../utils/richText.js';

function Contacto({ language }) {
  // Set document title and per-page meta tags
  useEffect(() => {
    updateMetaTags(getPageMeta(language, '/contacto'));
  }, [language]);

  return (
    <main id="contenido" tabIndex="-1">
      <section id="contacto" className="py-5" style={{ marginTop: '56px' }}>
        <div className="container">
          <header>
            <h1 className="text-center mb-5">{t(language, 'contact.title')}</h1>
          </header>
          <div className="row justify-content-center">
            <div className="col-lg-6">
              <article className="card shadow-sm" style={{transform: "translateY(0px)"}}>
                <div className="card-body p-4">
                  <header>
                    <h2 className="card-title mb-4 h5">{t(language, 'contact.cardTitle')}</h2>
                  </header>
                  <p className="card-text mb-4">
                    {t(language, 'contact.description')}
                  </p>
                  <address className="contact-info">
                    <div className="mb-3">
                      <i className="bi bi-envelope-fill me-2" aria-hidden="true"></i>
                      <a href={`mailto:${PROFILE.email}`} target="_blank" rel="noopener">{PROFILE.email}</a>
                    </div>
                    <div className="mb-3">
                      <i className="bi bi-telephone-fill me-2" aria-hidden="true"></i>
                      <a className='bi bi-whatsapp text-success' href={PROFILE.whatsapp} target="_blank" rel="noopener" aria-label={t(language, 'contact.whatsappLabel')}> WhatsApp</a>
                      <span className='mx-2'>|</span>
                      <a className='bi bi-telegram text-info' href={PROFILE.telegram} target="_blank" rel="noopener" aria-label={t(language, 'contact.telegramLabel')}> Telegram </a>
                    </div>
                    <div className="mb-3">
                      <i className="bi bi-geo-alt-fill me-2" aria-hidden="true"></i>
                      <span>{t(language, 'contact.location')}</span>
                    </div>
                  </address>
                  <div className="social-links mt-4" role="group" aria-label={t(language, 'contact.socialLabel')}>
                    {PROFILE.social.map(({ name, icon, url }, i) => (
                      <a key={name} href={url} className={`btn btn-outline-info${i < PROFILE.social.length - 1 ? ' me-2' : ''}`} target="_blank" rel="noopener" aria-label={fillText(t(language, 'contact.socialProfile'), { name: PROFILE.name, network: name })}>
                        <i className={`bi ${icon}`} aria-hidden="true"></i>
                      </a>
                    ))}
                  </div>
                </div>
                </article>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
export default Contacto;
