import { t } from '../utils/translations.js';
import VideoEmbed from './VideoEmbed.jsx';
import { workCharacter } from '../utils/works.js';
import { cardImage } from '../utils/images.js';

function DubCard({ item, language }) {
  return (
    <div className="col-lg-4 col-md-6 work-card">
      <article className="card">
        {item.video ? (
          <div className="card-video-top">
            <VideoEmbed
              src={item.video}
              poster={item.poster || item.image}
              logoPoster={!item.poster && item.category === 'Locuciones'}
              title={`${item.title} - ${item.mainCharacter || t(language, 'card.defaultCharacter')} - Carlos Lorenzo`}
              language={language}
            />
          </div>
        ) : item.image ? (
          <div className={item.category === "Locuciones" ? "card-img-top card-img-top-brand" : "card-img-top"}>
            <img
              className="card-image"
              {...cardImage(item.image)}
              alt={`${item.title} - ${item.mainCharacter || t(language, 'card.defaultCharacter')}`}
              loading="lazy"
            />
          </div>
        ) : null}
        <div className="card-body">
          <h3 className="card-title h5">{item.title}</h3>
          <p className="card-text">
            <em>{workCharacter(item, language)}</em><br />
            <span className="badge bg-info mt-1">{item.year}</span>
            <span className="badge bg-secondary ms-1">{t(language, `doblajes.categories.${item.category}`)}</span>
          </p>
        </div>
      </article>
    </div>
  );
}

export default DubCard;
