import { useState, useEffect } from 'react';
import { t } from '../utils/translations.js';
import Icon from './Icon.jsx';

function ScrollToTop({ language }) {
  const [isVisible, setIsVisible] = useState(false);
  // How much of the footer is on screen: the button rises above it, so it
  // never covers the footer's links (style.css puts it 30px from the bottom)
  const [footerShown, setFooterShown] = useState(0);

  // Show button when page is scrolled down
  useEffect(() => {
    const update = () => {
      setIsVisible(window.pageYOffset > 300);
      const footer = document.querySelector('footer');
      setFooterShown(footer ? Math.max(0, Math.round(window.innerHeight - footer.getBoundingClientRect().top)) : 0);
    };

    window.addEventListener('scroll', update);
    window.addEventListener('resize', update);

    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <>
      {isVisible && (
        <button
          onClick={scrollToTop}
          className="scroll-to-top btn btn-info"
          style={footerShown ? { bottom: 30 + footerShown } : undefined}
          aria-label={t(language, 'scroll.toTop')}
        >
          <Icon name="arrow-up" />
        </button>
      )}
    </>
  );
}

export default ScrollToTop;
