import { createContext, useContext, useState } from 'react';
import { translations } from '../i18n/translations';

const LanguageContext = createContext(null);

export const LanguageProvider = ({ children }) => {
  const [lang, setLangState] = useState(() => {
    const saved = localStorage.getItem('zarbaft_lang');
    return saved && ['uz', 'ru', 'en'].includes(saved) ? saved : 'uz';
  });

  const setLang = (nextLang) => {
    if (['uz', 'ru', 'en'].includes(nextLang)) {
      setLangState(nextLang);
      localStorage.setItem('zarbaft_lang', nextLang);
    }
  };

  const t = (path) => {
    const parts = path.split('.');
    let current = translations[lang] || translations.uz;
    for (const part of parts) {
      if (current && typeof current === 'object' && part in current) {
        current = current[part];
      } else {
        return path;
      }
    }
    return current;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
