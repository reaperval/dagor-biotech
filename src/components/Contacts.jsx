import { useLanguage } from '../i18n/LanguageContext.jsx';
import { company } from '../data/company.js';
import animalsChef from '../assets/animals-chef.png';
import gourmanique from '../assets/gourmanique.png';

export default function Contacts() {
  const { content } = useLanguage();
  const { ui, hero } = content;

  return (
    <footer id="contacts" className="footer">
      <div className="container footer__inner">
        <div>
          <h2 className="section-title">{ui.contacts}</h2>
          <p>{hero.city}</p>
          <p><a href={`tel:${company.phoneRaw}`}>{company.phone}</a></p>
          <p><a href={`mailto:${company.email}`}>{company.email}</a></p>
        </div>
        <ul className="footer__brands">
          <li><img src={animalsChef} alt="Animals' Chef" /></li>
          <li><img src={gourmanique} alt="Gourmanique" /></li>
        </ul>
      </div>
      <p className="container footer__copy">© {company.year} DAGOR Solutions</p>
    </footer>
  );
}
