"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';
import { translations } from './data/translations';

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [language, setLanguageState] = useState('es'); // Default to Spanish as requested
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    // Check local storage for language preference on client mount
    const savedLang = localStorage.getItem('portfolio_lang');
    if (savedLang === 'en' || savedLang === 'es') {
      setLanguageState(savedLang);
    }
    setIsMounted(true);
  }, []);

  const setLanguage = (lang) => {
    if (lang === 'en' || lang === 'es') {
      setLanguageState(lang);
      localStorage.setItem('portfolio_lang', lang);
    }
  };

  const toggleLanguage = () => {
    const nextLang = language === 'es' ? 'en' : 'es';
    setLanguage(nextLang);
  };

  // Safe translation helper
  const t = (path) => {
    const keys = path.split('.');
    let current = translations[language];

    for (const key of keys) {
      if (current && typeof current === 'object' && key in current) {
        current = current[key];
      } else {
        return path; // Fallback to path if not found
      }
    }
    return current;
  };

  // Helper to extract bilingual objects or default to string
  const getLocalized = (val) => {
    if (!val) return '';
    if (typeof val === 'object') {
      return val[language] || val['es'] || '';
    }
    return val;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, toggleLanguage, t, getLocalized, isMounted }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
