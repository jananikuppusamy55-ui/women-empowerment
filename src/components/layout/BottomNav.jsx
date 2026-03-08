'use client';
import { useLanguage } from '@/context/LanguageContext';
import { useAuth } from '@/context/AuthContext';
import styles from './BottomNav.module.css';

export default function BottomNav({ onNavigate, currentPage }) {
    const { t } = useLanguage();
    const { isAuthenticated, isAdmin } = useAuth();

    const items = isAdmin
        ? [
            { id: 'admin', icon: '📊', label: t('dashboard') },
            { id: 'admin-schemes', icon: '📋', label: t('schemes') },
            { id: 'admin-applications', icon: '📝', label: t('reviewApplications') },
            { id: 'settings', icon: '⚙️', label: t('settings') },
        ]
        : [
            { id: 'home', icon: '🏠', label: t('home') },
            { id: 'schemes', icon: '📋', label: t('schemes') },
            ...(isAuthenticated ? [
                { id: 'applications', icon: '📄', label: t('myApplications') },
                { id: 'profile', icon: '👤', label: t('profile') },
            ] : [
                { id: 'login', icon: '🔑', label: t('login') },
            ]),
        ];

    return (
        <nav className={`${styles.bottomNav} hide-desktop`}>
            {items.map(item => (
                <button
                    key={item.id}
                    className={`${styles.navItem} ${currentPage === item.id ? styles.active : ''}`}
                    onClick={() => onNavigate(item.id)}
                >
                    <span className={styles.icon}>{item.icon}</span>
                    <span className={styles.label}>{item.label}</span>
                    {currentPage === item.id && <span className={styles.indicator} />}
                </button>
            ))}
        </nav>
    );
}
