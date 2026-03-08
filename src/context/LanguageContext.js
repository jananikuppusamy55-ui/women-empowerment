'use client';
import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import translations from '@/data/translations';

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
    const [language, setLanguage] = useState('ta');

    useEffect(() => {
        const saved = localStorage.getItem('tn-magalir-lang');
        if (saved && (saved === 'ta' || saved === 'en')) {
            setLanguage(saved);
        }
    }, []);

    const switchLanguage = useCallback((lang) => {
        setLanguage(lang);
        localStorage.setItem('tn-magalir-lang', lang);
    }, []);

    const t = useCallback((key) => {
        return translations[language]?.[key] || translations.en?.[key] || key;
    }, [language]);

    return (
        <LanguageContext.Provider value={{ language, switchLanguage, t }}>
            {children}
        </LanguageContext.Provider>
    );
}

export function useLanguage() {
    const context = useContext(LanguageContext);
    if (!context) throw new Error('useLanguage must be used within a LanguageProvider');
    return context;
}
