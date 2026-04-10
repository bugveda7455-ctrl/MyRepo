import React, { createContext, useState, useContext, useEffect } from 'react';
import { getTranslation } from '../utils/translations';
import { STORAGE_KEYS } from '../utils/constants';

const LanguageContext = createContext();

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
};

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.USER_PREFERENCES);
    if (saved) {
      const prefs = JSON.parse(saved);
      return prefs.language || 'hinglish';
    }
    return 'hinglish';
  });
  
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.USER_PREFERENCES);
    const prefs = saved ? JSON.parse(saved) : {};
    prefs.language = language;
    localStorage.setItem(STORAGE_KEYS.USER_PREFERENCES, JSON.stringify(prefs));
  }, [language]);
  
  const t = (key) => getTranslation(key, language);
  
  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};