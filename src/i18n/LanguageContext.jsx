import { createContext, useContext, useEffect, useState } from 'react';
import uk from './locales/uk.js';
import en from './locales/en.js';
import pl from './locales/pl.js';

const locales = { uk, en, pl };
const STORAGE_KEY = 'dagor-language';

const LanguageContext = createContext(null);

function getInitialLanguage() {
  const saved = localStorage.getItem(STORAGE_KEY);
  return saved in locales ? saved : 'uk';
}

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(getInitialLanguage);

  useEffect(() => {
    document.documentElement.lang = language;
    localStorage.setItem(STORAGE_KEY, language);
  }, [language]);

  const value = {
    language,
    setLanguage,
    languages: Object.keys(locales),
    content: locales[language],
  };

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  return useContext(LanguageContext);
}
