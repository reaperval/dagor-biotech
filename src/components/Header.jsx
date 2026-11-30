import { useLanguage } from '../i18n/LanguageContext.jsx';
import logo from '../assets/logo.png';
import useActiveSection from '../hooks/useActiveSection.js';

export default function Header({ theme, onToggleTheme }) {
  const { language, setLanguage, languages, content } = useLanguage();

  const navItems = [
    { id: 'about', label: content.ui.about },
    ...content.categories.map(({ id, title }) => ({ id, label: title })),
    { id: 'contacts', label: content.ui.contacts },
  ];
  const activeId = useActiveSection(navItems.map((item) => item.id));

  return (
    <header className="header">
      <div className="header__top container">
        <a className="header__brand" href="#about">
          <img src={logo} alt="DAGOR Solutions" />
        </a>
        <div className="header__controls">
          <div className="language-switch" role="group" aria-label="Language">
            {languages.map((code) => (
              <button
                key={code}
                type="button"
                className={code === language ? 'is-active' : ''}
                onClick={() => setLanguage(code)}
              >
                {code.toUpperCase()}
              </button>
            ))}
          </div>
          <button type="button" className="theme-toggle" onClick={onToggleTheme}>
            {theme === 'light' ? content.ui.themeDark : content.ui.themeLight}
          </button>
        </div>
      </div>
      <nav className="category-nav" aria-label={content.ui.categories}>
        <ul className="container">
          {navItems.map(({ id, label }) => (
            <li key={id}>
              <a href={`#${id}`} className={id === activeId ? 'is-active' : ''}>
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
