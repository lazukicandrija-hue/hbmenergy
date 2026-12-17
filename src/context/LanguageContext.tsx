'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

export type Language = 'sr' | 'en';

interface LanguageContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
}

const LanguageContext = createContext<LanguageContextType>({
  lang: 'sr',
  setLang: () => {},
  toggleLang: () => {},
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Language>('sr');

  useEffect(() => {
    try {
      const saved = localStorage.getItem('bhm-lang');
      if (saved === 'sr' || saved === 'en') {
        setLangState(saved);
        document.documentElement.lang = saved;
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const setLang = (newLang: Language) => {
    setLangState(newLang);
    try {
      localStorage.setItem('bhm-lang', newLang);
    } catch {
      // ignore storage errors
    }
    if (typeof document !== 'undefined') {
      document.documentElement.lang = newLang;
      if (window.location.pathname === '/') {
        document.title =
          newLang === 'en'
            ? 'BHM Energy | Electrical Installations & Engineering, Novi Sad, Serbia'
            : 'BHM Energy | Elektroinstalacije i fina galanterija, Novi Sad, Srbija';
      }
    }
  };

  const toggleLang = () => {
    setLang(lang === 'sr' ? 'en' : 'sr');
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
