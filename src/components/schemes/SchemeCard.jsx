'use client';
import { useLanguage } from '@/context/LanguageContext';
import { useApp } from '@/context/AppContext';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import styles from './SchemeCard.module.css';

export default function SchemeCard({ scheme, recommendation, onViewDetails, onApply, compact = false }) {
    const { language, t } = useLanguage();
    const { toggleSaveScheme, isSchSaved } = useApp();
    const saved = isSchSaved(scheme.id);

    const daysLeft = Math.ceil((new Date(scheme.deadline) - new Date()) / (1000 * 60 * 60 * 24));

    return (
        <div className={`${styles.card} ${compact ? styles.compact : ''} animate-slide-up`}>
            <div className={styles.header}>
                <span className={styles.icon}>{scheme.icon}</span>
                <div className={styles.meta}>
                    <h3 className={styles.title}>{scheme.name[language]}</h3>
                    <p className={styles.dept}>{scheme.department[language]}</p>
                </div>
                <button
                    className={`${styles.saveBtn} ${saved ? styles.saved : ''}`}
                    onClick={(e) => { e.stopPropagation(); toggleSaveScheme(scheme.id); }}
                    title={saved ? 'Saved' : 'Save'}
                >
                    {saved ? '❤️' : '🤍'}
                </button>
            </div>

            <p className={styles.description}>{scheme.description[language]}</p>

            <div className={styles.tags}>
                {scheme.benefitTags.map(tag => (
                    <Badge key={tag} tag={tag} label={t(tag)} />
                ))}
            </div>

            <div className={styles.details}>
                <div className={styles.detail}>
                    <span className={styles.detailIcon}>💰</span>
                    <span className={styles.detailText}>{scheme.benefitAmount}</span>
                </div>
                {daysLeft > 0 && (
                    <div className={`${styles.detail} ${daysLeft <= 30 ? styles.urgent : ''}`}>
                        <span className={styles.detailIcon}>📅</span>
                        <span className={styles.detailText}>
                            {daysLeft} {language === 'ta' ? 'நாட்கள் மீதமுள்ளன' : 'days left'}
                        </span>
                    </div>
                )}
            </div>

            {recommendation && (
                <div className={styles.eligibility}>
                    <div className={`${styles.eligBar} ${recommendation.isEligible ? styles.eligible : recommendation.score >= 60 ? styles.partial : styles.notEligible}`}>
                        <div className={styles.eligFill} style={{ width: `${recommendation.score}%` }} />
                    </div>
                    <span className={styles.eligLabel}>
                        {recommendation.isEligible ? `✅ ${t('eligibleTag')}` : recommendation.score >= 60 ? `⚡ ${recommendation.score}% ${language === 'ta' ? 'பொருத்தம்' : 'Match'}` : `${recommendation.score}% ${language === 'ta' ? 'பொருத்தம்' : 'Match'}`}
                    </span>
                </div>
            )}

            <div className={styles.actions}>
                <Button variant="secondary" size="sm" onClick={() => onViewDetails?.(scheme)}>
                    {t('viewDetails')}
                </Button>
                <Button variant="primary" size="sm" onClick={() => onApply?.(scheme)}>
                    {t('applyNow')}
                </Button>
            </div>
        </div>
    );
}
