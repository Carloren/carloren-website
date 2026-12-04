// Bootstrap's modal plugin: makes data-bs-toggle="modal" open the PASAVE dialog
import 'bootstrap/js/dist/modal';
import { Link } from 'react-router-dom';
import { t } from '../utils/translations.js';
import { localePath } from '../utils/locale.js';
import { PRIVACY_PATH, LEGAL_PATH } from '../utils/richText.js';

function Footer({ language, theme }) {
  return (
    <>
      {/* Three columns: copyright, PASAVE clause, legal pages (style.css: .footer-row) */}
      <footer className="py-4">
        <div className="container footer-row">
          <p className="mb-0">&copy; {new Date().getFullYear()} Carloren - Carlos Lorenzo</p>
          <p className="mb-0">
            {t(language, 'footer.copyright')}
            <button
              type="button"
              className='btn btn-link link-info p-0 border-0 align-baseline'
              style={{ fontSize: 'inherit', lineHeight: 'inherit' }}
              data-bs-toggle="modal"
              data-bs-target="#pasaveModal"
            >
              {t(language, 'footer.PASAVELink')}
            </button>
          </p>
          <p className="mb-0">
            <Link className="link-info" to={localePath(language, LEGAL_PATH)}>{t(language, 'footer.legalLink')}</Link>
            {' · '}
            <Link className="link-info" to={localePath(language, PRIVACY_PATH)}>{t(language, 'footer.privacyLink')}</Link>
          </p>
        </div>
      </footer>

      {/* Modal */}
      <div
        className="modal fade"
        id="pasaveModal"
        tabIndex="-1"
        aria-labelledby="pasaveModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-lg">
          <div className={`modal-content ${theme === 'dark' ? 'bg-dark text-light' : 'bg-light text-dark'}`}>
            <div className={`modal-header ${theme === 'dark' ? 'border-0' : ''}`}>
              <h5 className="modal-title text-info" id="pasaveModalLabel">{t(language, 'footer.PASAVELink')}</h5>
              <button
                type="button"
                className={`btn-close ${theme === 'dark' ? 'btn-close-white' : ''}`}
                data-bs-dismiss="modal"
                aria-label={t(language, 'footer.close')}
              ></button>
            </div>
            <div className="modal-body">
              <p style={{ textAlign: 'justify', lineHeight: '1.6' }}>
                {t(language, 'footer.PASAVEText')}
              </p>
            </div>
            <div className={`modal-footer ${theme === 'dark' ? 'border-0' : ''}`}>
              <button
                type="button"
                className='btn btn-info'
                data-bs-dismiss="modal"
              >
                {t(language, 'footer.close')}
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Footer;
