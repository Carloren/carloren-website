import { Fragment } from 'react';
import { Link } from 'react-router-dom';
import { localePath } from '../utils/locale.js';
import { aboutContent, parseRichText } from '../utils/about.js';

// Text with *Title* and [link](href) markup (utils/about.js)
function RichText({ text, language }) {
  return parseRichText(text).map((part, i) => {
    if (part.em) return <em key={i}>{part.text}</em>;
    if (part.href?.startsWith('/')) return <Link key={i} to={localePath(language, part.href)}>{part.text}</Link>;
    if (part.href?.startsWith('http')) return <a key={i} href={part.href} target="_blank" rel="noopener">{part.text}</a>;
    if (part.href) return <a key={i} href={part.href}>{part.text}</a>; // mailto:
    return <Fragment key={i}>{part.text}</Fragment>;
  });
}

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
