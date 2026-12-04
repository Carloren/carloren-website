import RichText from './RichText.jsx';
import { aboutContent } from '../utils/about.js';

// Home page: bio on one side and FAQ on the other (one column on mobile). The
// questions are native <details>: they open with the keyboard and without
// JavaScript, and their answers are in the HTML even when closed.
function AboutSection({ language }) {
  const about = aboutContent(language);
  return (
    <section id="sobre-mi" className="about-section py-5" aria-labelledby="sobre-mi-title">
      <div className="container">
        <h2 id="sobre-mi-title" className="text-center mb-5">{about.title}</h2>
        <div className="row g-4 g-lg-5">
          <div className="col-lg-6 about-bio">
            {about.bio.map((text, i) => (
              <p key={i} className={i === 0 ? 'lead' : undefined}><RichText text={text} language={language} /></p>
            ))}
          </div>
          <div className="col-lg-6">
            <h3 className="h4 mb-3">{about.faqTitle}</h3>
            <div className="faq-list">
              {about.faq.map(({ question, answer }) => (
                <details key={question} className="faq-item">
                  <summary>
                    {question}
                    <i className="bi bi-chevron-down" aria-hidden="true"></i>
                  </summary>
                  <p className="faq-answer"><RichText text={answer} language={language} /></p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
