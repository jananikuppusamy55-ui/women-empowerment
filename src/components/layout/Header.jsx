'use client';
import { useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { useAuth } from '@/context/AuthContext';
import { useApp } from '@/context/AppContext';
import styles from './Header.module.css';

export default function Header({ onNavigate, currentPage }) {
    const { language, switchLanguage, t } = useLanguage();
    const { user, isAuthenticated, isAdmin, logout } = useAuth();
    const { unreadCount } = useApp();
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <header className={styles.header}>
            <div className={styles.inner}>
                <div className={styles.left}>
                    <button className={styles.logo} onClick={() => onNavigate('home')}>
                        <img src="/logo.png" alt="TN Magalir" className={styles.logoImg} />
                    </button>
                </div>

                <nav className={`${styles.nav} hide-mobile`}>
                    {['home', 'schemes'].map(page => (
                        <button
                            key={page}
                            className={`${styles.navLink} ${currentPage === page ? styles.active : ''}`}
                            onClick={() => onNavigate(page)}
                        >
                            {t(page)}
                        </button>
                    ))}
                    {isAuthenticated && !isAdmin && (
                        <>
                            <button className={`${styles.navLink} ${currentPage === 'applications' ? styles.active : ''}`} onClick={() => onNavigate('applications')}>
                                {t('myApplications')}
                            </button>
                            <button className={`${styles.navLink} ${currentPage === 'profile' ? styles.active : ''}`} onClick={() => onNavigate('profile')}>
                                {t('profile')}
                            </button>
                        </>
                    )}
                    {isAdmin && (
                        <button className={`${styles.navLink} ${currentPage === 'admin' ? styles.active : ''}`} onClick={() => onNavigate('admin')}>
                            {t('admin')}
                        </button>
                    )}
                </nav>

                <div className={styles.right}>
                    <button className={styles.langToggle} onClick={() => switchLanguage(language === 'ta' ? 'en' : 'ta')}>
                        {language === 'ta' ? 'EN' : 'தமிழ்'}
                    </button>

                    {isAuthenticated && (
                        <button className={styles.notifBtn} onClick={() => onNavigate('notifications')}>
                            🔔
                            {unreadCount > 0 && <span className={styles.badge}>{unreadCount}</span>}
                        </button>
                    )}

                    {isAuthenticated ? (
                        <div className={styles.userMenu}>
                            <button className={styles.avatar} onClick={() => setMenuOpen(!menuOpen)}>
                                {user?.name ? user.name.charAt(0).toUpperCase() : '👤'}
                            </button>
                            {menuOpen && (
                                <div className={styles.dropdown}>
                                    <div className={styles.dropdownHeader}>
                                        <strong>{user?.name || (language === 'ta' ? 'பயனர்' : 'User')}</strong>
                                        <span className={styles.role}>{isAdmin ? t('admin') : user?.role === 'guardian' ? t('guardian') : t('woman')}</span>
                                    </div>
                                    <hr className={styles.divider} />
                                    <button onClick={() => { onNavigate('profile'); setMenuOpen(false); }}>{t('profile')}</button>
                                    <button onClick={() => { onNavigate('settings'); setMenuOpen(false); }}>{t('settings')}</button>
                                    <hr className={styles.divider} />
                                    <button onClick={logout} className={styles.logoutBtn}>{t('logout')}</button>
                                </div>
                            )}
                        </div>
                    ) : (
                        <button className={styles.loginBtn} onClick={() => onNavigate('login')}>
                            {t('login')}
                        </button>
                    )}

                    <button className={`${styles.menuBtn} hide-desktop`} onClick={() => setMenuOpen(!menuOpen)}>
                        ☰
                    </button>
                </div>
            </div>
        </header>
    );
}
