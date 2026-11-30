import { useLanguage } from '../i18n/LanguageContext.jsx';
import { company } from '../data/company.js';

export default function Hero() {
  const { content } = useLanguage();
  const { hero, ui } = content;

  return (
    <section id="about" className="hero container">
      <div className="hero__text">
        <h1>DAGOR Solutions</h1>
        <p className="hero__title">{hero.title}</p>
        <p className="hero__tagline">{hero.tagline}</p>
        <p className="hero__lead">{hero.lead}</p>
        <a className="button" href="#hydrolysates">{ui.viewCatalog}</a>
      </div>
      <dl className="hero__facts">
        <div>
          <dt>{ui.city}</dt>
          <dd>{hero.city}</dd>
        </div>
        <div>
          <dt>{ui.phone}</dt>
          <dd><a href={`tel:${company.phoneRaw}`}>{company.phone}</a></dd>
        </div>
        <div>
          <dt>{ui.email}</dt>
          <dd><a href={`mailto:${company.email}`}>{company.email}</a></dd>
        </div>
        <div>
          <dt>{ui.focus}</dt>
          <dd>{hero.focus}</dd>
        </div>
      </dl>
    </section>
  );
}
