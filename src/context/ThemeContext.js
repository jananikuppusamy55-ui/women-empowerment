'use client';
import { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export function ThemeProvider({ children }) {
    const [theme, setTheme] = useState('light');
    const [fontSize, setFontSize] = useState('normal');
    const [contrast, setContrast] = useState('normal');

    useEffect(() => {
        const saved = localStorage.getItem('tn-magalir-theme');
        const savedFont = localStorage.getItem('tn-magalir-fontsize');
        const savedContrast = localStorage.getItem('tn-magalir-contrast');
        if (saved) setTheme(saved);
        if (savedFont) setFontSize(savedFont);
        if (savedContrast) setContrast(savedContrast);
    }, []);

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme);
        document.documentElement.setAttribute('data-font-size', fontSize);
        document.documentElement.setAttribute('data-contrast', contrast);
        localStorage.setItem('tn-magalir-theme', theme);
        localStorage.setItem('tn-magalir-fontsize', fontSize);
        localStorage.setItem('tn-magalir-contrast', contrast);
    }, [theme, fontSize, contrast]);

    const toggleTheme = () => setTheme(t => t === 'light' ? 'dark' : 'light');
    const toggleFontSize = () => setFontSize(f => f === 'normal' ? 'large' : 'normal');
    const toggleContrast = () => setContrast(c => c === 'normal' ? 'high' : 'normal');

    return (
        <ThemeContext.Provider value={{
            theme, fontSize, contrast,
            toggleTheme, toggleFontSize, toggleContrast,
            isDark: theme === 'dark',
        }}>
            {children}
        </ThemeContext.Provider>
    );
}

export function useTheme() {
    const context = useContext(ThemeContext);
    if (!context) throw new Error('useTheme must be used within a ThemeProvider');
    return context;
}
