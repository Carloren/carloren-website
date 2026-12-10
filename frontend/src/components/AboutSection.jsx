import RichText from './RichText.jsx';
import { aboutContent, ABOUT_ID, ABOUT_PHOTO } from '../utils/about.js';
import Icon from './Icon.jsx';

// Home page: bio on one side and FAQ on the other (one column on mobile), with
// the photo beside the bio's first paragraph. The questions are native
// <details>: they open with the keyboard and without JavaScript, and their
// answers are in the HTML even when closed.
function AboutSection({ language }) {
  const about = aboutContent(language);
  const [lead, ...bio] = about.bio;
  const { src, width, height } = ABOUT_PHOTO;
  return (
    <section id={ABOUT_ID} className="about-section py-5" aria-labelledby="sobre-mi-title">
      <div className="container">
        <h2 id="sobre-mi-title" className="text-center mb-5">{about.title}</h2>
        <div className="row g-4 g-lg-5">
          <div className="col-lg-6 about-bio">
            {/* The photo's box takes the paragraph's height (style.css) */}
            <div className="about-intro">
              <div className="about-photo">
                <img
                  src={src}
                  width={width}
                  height={height}
                  alt={about.photoAlt}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <p className="lead"><RichText text={lead} language={language} /></p>
            </div>
            {bio.map((text, i) => (
              <p key={i}><RichText text={text} language={language} /></p>
            ))}
          </div>
          <div className="col-lg-6">
            <h3 className="h4 mb-3">{about.faqTitle}</h3>
            <div className="faq-list">
              {about.faq.map(({ question, answer }) => (
                <details key={question} className="faq-item">
                  <summary>
                    {question}
                    <Icon name="chevron-down" />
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
