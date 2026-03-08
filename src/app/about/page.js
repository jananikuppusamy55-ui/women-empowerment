'use client';
import Header from '@/components/layout/Header';
import BottomNav from '@/components/layout/BottomNav';
import styles from '../page.module.css';
import { useLanguage } from '@/context/LanguageContext';

export default function AboutPage() {
    const { language, t } = useLanguage();

    const stats = [
        { label: language === 'ta' ? 'பயனாளிகள்' : 'Beneficiaries', value: '1.2M+' },
        { label: language === 'ta' ? 'திட்டங்கள்' : 'Schemes', value: '40+' },
        { label: language === 'ta' ? 'நிதி உதவி' : 'Financial Aid', value: '₹500Cr+' },
        { label: language === 'ta' ? 'மாவட்டங்கள்' : 'Districts', value: '38' },
    ];

    return (
        <div className={styles.app}>
            <Header onNavigate={() => { }} />
            <main className={styles.main}>
                <div className={styles.section}>
                    <h1 className={styles.heroTitle}>
                        {language === 'ta' ? 'எங்களைப் பற்றி' : 'About TN Magalir'}
                    </h1>
                    <p className={styles.heroSubtitle}>
                        {language === 'ta'
                            ? 'தமிழ்நாடு அரசின் மகளிர் நலத் திட்டங்களை தகுதியுள்ள பெண்களுக்கு கொண்டு சேர்க்கும் ஒரு முன்னோடித் திட்டம்.'
                            : 'A flagship initiative by the Government of Tamil Nadu to bring welfare schemes directly to eligible women.'}
                    </p>

                    <div className={styles.heroStats} style={{ marginTop: 'var(--space-8)' }}>
                        {stats.map((s, i) => (
                            <div key={i} className={styles.stat}>
                                <span className={styles.statNum}>{s.value}</span>
                                <span className={styles.statLabel}>{s.label}</span>
                            </div>
                        ))}
                    </div>

                    <section style={{ marginTop: 'var(--space-12)' }}>
                        <h2 className={styles.sectionTitle}>{language === 'ta' ? 'எங்கள் நோக்கம்' : 'Our Mission'}</h2>
                        <div style={{ background: 'var(--bg-elevated)', padding: 'var(--space-8)', borderRadius: 'var(--radius-2xl)', border: '1px solid var(--border-primary)' }}>
                            <p style={{ fontSize: 'var(--text-lg)', lineHeight: '1.8', color: 'var(--text-secondary)' }}>
                                {language === 'ta'
                                    ? 'பெண்களுக்கு அதிகாரமளித்தல் மற்றும் அவர்களின் பொருளாதார சுதந்திரத்தை உறுதி செய்வதே எங்களின் முதன்மையான நோக்கம். தொழில்நுட்பத்தின் மூலம் அரசுத் திட்டங்களை வெளிப்படையாகவும் வேகமாகவும் மக்களிடம் கொண்டு சேர்க்கிறோம்.'
                                    : 'Our primary mission is to ensure women empowerment and their economic independence. We leverage technology to deliver government schemes transparently and swiftly to the citizens.'}
                            </p>
                        </div>
                    </section>
                </div>
            </main>
            <BottomNav activeTab="about" onNavigate={() => { }} />
        </div>
    );
}
