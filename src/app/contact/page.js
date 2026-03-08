'use client';
import Header from '@/components/layout/Header';
import BottomNav from '@/components/layout/BottomNav';
import Button from '@/components/ui/Button';
import styles from '../page.module.css';
import { useLanguage } from '@/context/LanguageContext';
import { useState } from 'react';

export default function ContactPage() {
    const { language, t } = useLanguage();
    const [form, setForm] = useState({ name: '', email: '', message: '' });
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);
    };

    return (
        <div className={styles.app}>
            <Header onNavigate={() => { }} />
            <main className={styles.main}>
                <div className={styles.section}>
                    <h1 className={styles.heroTitle}>
                        {language === 'ta' ? 'தொடர்பு கொள்ள' : 'Contact Support'}
                    </h1>
                    <p className={styles.heroSubtitle}>
                        {language === 'ta'
                            ? 'உங்களுக்கு ஏதேனும் உதவி தேவைப்பட்டால் அல்லது கேள்விகள் இருந்தால் எங்களை தொடர்பு கொள்ளவும்.'
                            : 'Reach out to us if you need any assistance or have any questions.'}
                    </p>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 'var(--space-8)', marginTop: 'var(--space-12)' }}>
                        <div style={{ background: 'var(--bg-elevated)', padding: 'var(--space-8)', borderRadius: 'var(--radius-2xl)', border: '1px solid var(--border-primary)' }}>
                            {submitted ? (
                                <div style={{ textAlign: 'center' }}>
                                    <span style={{ fontSize: '3rem' }}>✅</span>
                                    <h3>{language === 'ta' ? 'அனுப்பப்பட்டது!' : 'Sent Successfully!'}</h3>
                                    <p>{language === 'ta' ? 'உங்கள் செய்தி பெறப்பட்டது. விரைவில் தொடர்பு கொள்கிறோம்.' : 'We have received your message and will get back to you soon.'}</p>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} className={styles.authForm}>
                                    <div className={styles.inputGroup}>
                                        <label>{language === 'ta' ? 'பெயர்' : 'Name'}</label>
                                        <input type="text" required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
                                    </div>
                                    <div className={styles.inputGroup}>
                                        <label>{language === 'ta' ? 'மின்னஞ்சல்' : 'Email'}</label>
                                        <input type="email" required value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
                                    </div>
                                    <div className={styles.inputGroup}>
                                        <label>{language === 'ta' ? 'செய்தி' : 'Message'}</label>
                                        <textarea
                                            style={{ padding: '12px 16px', borderRadius: 'var(--radius-lg)', border: '1.5px solid var(--border-primary)', minHeight: '120px', background: 'var(--bg-primary)' }}
                                            required
                                            value={form.message}
                                            onChange={e => setForm({ ...form, message: e.target.value })}
                                        />
                                    </div>
                                    <Button variant="primary" size="lg" fullWidth type="submit">
                                        {language === 'ta' ? 'அனுப்பு' : 'Send Message'}
                                    </Button>
                                </form>
                            )}
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
                            <div style={{ background: 'var(--bg-elevated)', padding: 'var(--space-6)', borderRadius: 'var(--radius-xl)', border: '1px solid var(--border-primary)' }}>
                                <h4 style={{ margin: '0 0 var(--space-2) 0' }}>📍 {language === 'ta' ? 'முகவரி' : 'Address'}</h4>
                                <p style={{ color: 'var(--text-secondary)', margin: 0 }}>
                                    Tamil Nadu Corporation for Development of Women,<br />
                                    No. 100, Anna Salai, Chennai - 600032.
                                </p>
                            </div>
                            <div style={{ background: 'var(--bg-elevated)', padding: 'var(--space-6)', borderRadius: 'var(--radius-xl)', border: '1px solid var(--border-primary)' }}>
                                <h4 style={{ margin: '0 0 var(--space-2) 0' }}>📞 {language === 'ta' ? 'தொலைபேசி' : 'Helpline'}</h4>
                                <p style={{ color: 'var(--text-secondary)', margin: 0 }}>1800 425 0123 / 1091 (Women Helpline)</p>
                            </div>
                            <div style={{ background: 'var(--bg-elevated)', padding: 'var(--space-6)', borderRadius: 'var(--radius-xl)', border: '1px solid var(--border-primary)' }}>
                                <h4 style={{ margin: '0 0 var(--space-2) 0' }}>📧 {language === 'ta' ? 'மின்னஞ்சல்' : 'Email'}</h4>
                                <p style={{ color: 'var(--text-secondary)', margin: 0 }}>support@tnmagalir.tn.gov.in</p>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
            <BottomNav activeTab="contact" onNavigate={() => { }} />
        </div>
    );
}
