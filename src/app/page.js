'use client';
import { useState, useCallback, useEffect } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { useAuth } from '@/context/AuthContext';
import { useApp } from '@/context/AppContext';
import { getRecommendations, searchSchemes, checkEligibility } from '@/lib/recommendationEngine';
import schemes from '@/data/schemes';
import Header from '@/components/layout/Header';
import BottomNav from '@/components/layout/BottomNav';
import Button from '@/components/ui/Button';
import Badge, { StatusBadge } from '@/components/ui/Badge';
import SchemeCard from '@/components/schemes/SchemeCard';
import AdminDashboard from '@/components/admin/AdminDashboard';
import styles from './page.module.css';

// ─── Landing Section ─────────────
function LandingPage({ onNavigate, language, t }) {
  const categories = [
    { icon: '💰', key: 'cash', label: t('cash') },
    { icon: '📚', key: 'educationTag', label: t('educationTag') },
    { icon: '🏥', key: 'health', label: t('health') },
    { icon: '🛠️', key: 'skill', label: t('skill') },
    { icon: '🏠', key: 'housing', label: t('housing') },
    { icon: '💒', key: 'marriage', label: t('marriage') },
    { icon: '💼', key: 'employment_tag', label: t('employment_tag') },
    { icon: '🍱', key: 'nutrition', label: t('nutrition') },
  ];

  return (
    <div className={styles.landing}>
      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <div className={styles.heroBadge}>
            <span className={styles.badgePulse}></span>
            {t('poweredBy')}
          </div>
          <h1 className={styles.heroTitle}>{t('appTagline')}</h1>
          <p className={styles.heroSubtitle}>{t('appDescription')}</p>
          <div className={styles.heroActions}>
            <Button variant="primary" size="lg" onClick={() => onNavigate('schemes')}>
              {t('allSchemes')}
              <span className={styles.btnIcon}>→</span>
            </Button>
            <Button variant="secondary" size="lg" onClick={() => onNavigate('login')}>
              {t('register')}
            </Button>
          </div>
          <div className={styles.heroStats}>
            <div className={styles.stat}>
              <span className={styles.statNum}>40+</span>
              <span className={styles.statLabel}>{t('schemes')}</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statNum}>38</span>
              <span className={styles.statLabel}>{language === 'ta' ? 'மாவட்டங்கள்' : 'Districts'}</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statNum}>100%</span>
              <span className={styles.statLabel}>{language === 'ta' ? 'உறுதி' : 'Reliable'}</span>
            </div>
          </div>
        </div>
        <div className={styles.heroVisual}>
          <div className={styles.glowRing}></div>
          <img src="/logo.png" alt="TN Magalir" className={styles.heroLogo} />
        </div>
      </section>

      {/* Categories */}
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>
          {language === 'ta' ? 'திட்ட வகைகள்' : 'Scheme Categories'}
        </h2>
        <div className={styles.categories}>
          {categories.map(cat => (
            <button
              key={cat.key}
              className={styles.categoryCard}
              onClick={() => onNavigate('schemes', { benefitType: cat.key })}
            >
              <span className={styles.catIcon}>{cat.icon}</span>
              <span className={styles.catLabel}>{cat.label}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Featured Schemes */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>
            {language === 'ta' ? 'முக்கிய திட்டங்கள்' : 'Featured Schemes'}
          </h2>
          <Button variant="ghost" size="sm" onClick={() => onNavigate('schemes')}>
            {t('viewAll')} →
          </Button>
        </div>
        <div className={styles.schemeGrid}>
          {schemes.slice(0, 6).map(scheme => (
            <SchemeCard
              key={scheme.id}
              scheme={scheme}
              onViewDetails={(s) => onNavigate('schemeDetail', { scheme: s })}
              onApply={(s) => onNavigate('apply', { scheme: s })}
              compact
            />
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className={styles.footer}>
        <div className={styles.footerContent}>
          <div className={styles.footerBrand}>
            <img src="/logo.png" alt="TN Magalir" className={styles.footerLogoImg} />
          </div>
          <p className={styles.footerText}>{t('copyright')}</p>
          <div className={styles.footerLinks}>
            <a href="#">{t('privacyPolicy')}</a>
            <a href="#">{t('termsOfService')}</a>
            <a href="#">{t('helpCenter')}</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

// ─── Login Page ─────────────
function LoginPage({ onNavigate, t, language }) {
  const { loginWithOtp, loginAdmin } = useAuth();
  const [mode, setMode] = useState('user'); // user | admin
  const [step, setStep] = useState(1); // 1: mobile, 2: otp
  const [role, setRole] = useState('woman');
  const [mobile, setMobile] = useState('');
  const [otp, setOtp] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSendOtp = () => {
    if (mobile.length !== 10) { setError(language === 'ta' ? '10 இலக்க எண்ணை உள்ளிடவும்' : 'Enter 10-digit number'); return; }
    setError('');
    setStep(2);
  };

  const handleVerifyOtp = async () => {
    setLoading(true);
    setError('');
    try {
      await loginWithOtp(mobile, otp, role);
      onNavigate('profileWizard');
    } catch (e) {
      setError(language === 'ta' ? 'தவறான OTP' : 'Invalid OTP');
    }
    setLoading(false);
  };

  const handleAdminLogin = async () => {
    setLoading(true);
    setError('');
    try {
      await loginAdmin(email, password);
      onNavigate('admin');
    } catch (e) {
      setError(language === 'ta' ? 'தவறான சான்றுகள்' : 'Invalid credentials');
    }
    setLoading(false);
  };

  return (
    <div className={styles.authPage}>
      <div className={styles.authCard}>
        <div className={styles.authHeader}>
          <img src="/logo.png" alt="TN Magalir" className={styles.authLogoImg} />
          <h2>{mode === 'admin' ? t('adminLogin') : t('loginTitle')}</h2>
        </div>

        {mode === 'user' ? (
          <>
            {step === 1 ? (
              <div className={styles.authForm}>
                <div className={styles.roleSelect}>
                  <button className={`${styles.roleBtn} ${role === 'woman' ? styles.roleActive : ''}`} onClick={() => setRole('woman')}>
                    👩 {t('woman')}
                  </button>
                  <button className={`${styles.roleBtn} ${role === 'guardian' ? styles.roleActive : ''}`} onClick={() => setRole('guardian')}>
                    👨‍👧 {t('guardian')}
                  </button>
                </div>
                <div className={styles.inputGroup}>
                  <label>{t('mobileNumber')}</label>
                  <div className={styles.phoneInput}>
                    <span className={styles.prefix}>+91</span>
                    <input
                      type="tel"
                      maxLength={10}
                      placeholder={t('enterMobile')}
                      value={mobile}
                      onChange={e => setMobile(e.target.value.replace(/\D/g, ''))}
                    />
                  </div>
                </div>
                {error && <p className={styles.error}>{error}</p>}
                <Button variant="primary" size="lg" fullWidth onClick={handleSendOtp}>
                  {t('sendOtp')}
                </Button>
              </div>
            ) : (
              <div className={styles.authForm}>
                <p className={styles.otpInfo}>
                  {t('otpSent')}: <strong>+91 {mobile}</strong>
                </p>
                <div className={styles.inputGroup}>
                  <label>{t('enterOtp')}</label>
                  <input
                    type="text"
                    maxLength={6}
                    placeholder="• • • • • •"
                    value={otp}
                    onChange={e => setOtp(e.target.value.replace(/\D/g, ''))}
                    className={styles.otpInput}
                  />
                  <span className={styles.hint}>{t('otpHint')}</span>
                </div>
                {error && <p className={styles.error}>{error}</p>}
                <Button variant="primary" size="lg" fullWidth onClick={handleVerifyOtp} loading={loading}>
                  {t('verifyOtp')}
                </Button>
                <button className={styles.backLink} onClick={() => setStep(1)}>
                  ← {t('back')}
                </button>
              </div>
            )}
          </>
        ) : (
          <div className={styles.authForm}>
            <div className={styles.inputGroup}>
              <label>{t('email')}</label>
              <input type="email" placeholder="admin@tnmagalir.gov.in" value={email} onChange={e => setEmail(e.target.value)} />
            </div>
            <div className={styles.inputGroup}>
              <label>{t('password')}</label>
              <input type="password" placeholder="••••••••" value={password} onChange={e => setPassword(e.target.value)} />
            </div>
            {error && <p className={styles.error}>{error}</p>}
            <Button variant="primary" size="lg" fullWidth onClick={handleAdminLogin} loading={loading}>
              {t('login')}
            </Button>
          </div>
        )}

        <div className={styles.authFooter}>
          <button
            className={styles.switchMode}
            onClick={() => { setMode(mode === 'user' ? 'admin' : 'user'); setError(''); }}
          >
            {mode === 'user' ? t('adminLogin') : `← ${t('login')}`}
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Profile Wizard ─────────────
function ProfileWizard({ onNavigate, t, language }) {
  const { user, updateProfile } = useAuth();
  const [step, setStep] = useState(1);
  const totalSteps = user?.role === 'guardian' ? 6 : 5;
  const [form, setForm] = useState({
    name: user?.name || '',
    dob: '',
    age: '',
    gender: 'female',
    maritalStatus: '',
    guardianName: '',
    guardianRelation: '',
    childName: '',
    childDob: '',
    childAge: '',
    education: '',
    employment: '',
    annualIncome: '',
    community: '',
    disability: 'noDisability',
    district: '',
    taluk: '',
    village: '',
    aadharNumber: '',
    rationCardNumber: '',
    bankName: '',
    accountNumber: '',
    ifscCode: '',
  });

  const update = (key, val) => {
    setForm(f => {
      const u = { ...f, [key]: val };
      if (key === 'dob' && val) {
        const bd = new Date(val);
        const age = Math.floor((new Date() - bd) / (365.25 * 24 * 60 * 60 * 1000));
        u.age = age;
      }
      if (key === 'childDob' && val) {
        const bd = new Date(val);
        u.childAge = Math.floor((new Date() - bd) / (365.25 * 24 * 60 * 60 * 1000));
      }
      return u;
    });
  };

  const stepLabels = [
    t('personalDetails'),
    ...(user?.role === 'guardian' ? [t('guardianDetails')] : []),
    t('educationEmployment'),
    t('incomeCommunity'),
    t('locationDetails'),
    t('documentsBank'),
  ];

  const handleSave = () => {
    updateProfile(form);
    onNavigate('schemes');
  };

  return (
    <div className={styles.wizardPage}>
      <div className={styles.wizardCard}>
        <h2 className={styles.wizardTitle}>{t('createProfile')}</h2>

        {/* Progress */}
        <div className={styles.progressBar}>
          {stepLabels.map((label, i) => (
            <div key={i} className={`${styles.progressStep} ${i + 1 <= step ? styles.progressActive : ''} ${i + 1 < step ? styles.progressDone : ''}`}>
              <div className={styles.progressDot}>{i + 1 < step ? '✓' : i + 1}</div>
              <span className={styles.progressLabel}>{label}</span>
            </div>
          ))}
        </div>

        {/* Step Content */}
        <div className={styles.wizardContent}>
          {step === 1 && (
            <div className={styles.formGrid}>
              <div className={styles.inputGroup}>
                <label>{t('fullName')} *</label>
                <input value={form.name} onChange={e => update('name', e.target.value)} placeholder={language === 'ta' ? 'உங்கள் பெயர்' : 'Your full name'} />
              </div>
              <div className={styles.inputGroup}>
                <label>{t('dateOfBirth')} *</label>
                <input type="date" value={form.dob} onChange={e => update('dob', e.target.value)} />
              </div>
              {form.age && <div className={styles.ageDisplay}>{t('age')}: <strong>{form.age}</strong></div>}
              <div className={styles.inputGroup}>
                <label>{t('gender')}</label>
                <select value={form.gender} onChange={e => update('gender', e.target.value)}>
                  <option value="female">{t('female')}</option>
                  <option value="transgender">{t('transgender')}</option>
                </select>
              </div>
              <div className={styles.inputGroup}>
                <label>{t('maritalStatus')}</label>
                <select value={form.maritalStatus} onChange={e => update('maritalStatus', e.target.value)}>
                  <option value="">{language === 'ta' ? 'தேர்வு செய்க' : 'Select'}</option>
                  {['unmarried', 'married', 'widow', 'divorced', 'separated'].map(s => (
                    <option key={s} value={s}>{t(s)}</option>
                  ))}
                </select>
              </div>
            </div>
          )}

          {step === 2 && user?.role === 'guardian' && (
            <div className={styles.formGrid}>
              <div className={styles.inputGroup}>
                <label>{language === 'ta' ? 'பாதுகாவலர் பெயர்' : 'Guardian Name'} *</label>
                <input value={form.guardianName} onChange={e => update('guardianName', e.target.value)} />
              </div>
              <div className={styles.inputGroup}>
                <label>{language === 'ta' ? 'உறவுமுறை' : 'Relation'}</label>
                <select value={form.guardianRelation} onChange={e => update('guardianRelation', e.target.value)}>
                  <option value="">{language === 'ta' ? 'தேர்வு செய்க' : 'Select'}</option>
                  <option value="father">{language === 'ta' ? 'தந்தை' : 'Father'}</option>
                  <option value="mother">{language === 'ta' ? 'தாய்' : 'Mother'}</option>
                  <option value="other">{language === 'ta' ? 'மற்றவர்' : 'Other'}</option>
                </select>
              </div>
              <div className={styles.inputGroup}>
                <label>{language === 'ta' ? 'குழந்தையின் பெயர்' : 'Child Name'} *</label>
                <input value={form.childName} onChange={e => update('childName', e.target.value)} />
              </div>
              <div className={styles.inputGroup}>
                <label>{language === 'ta' ? 'குழந்தையின் பிறந்த தேதி' : 'Child DOB'}</label>
                <input type="date" value={form.childDob} onChange={e => update('childDob', e.target.value)} />
              </div>
            </div>
          )}

          {step === (user?.role === 'guardian' ? 3 : 2) && (
            <div className={styles.formGrid}>
              <div className={styles.inputGroup}>
                <label>{t('education')}</label>
                <select value={form.education} onChange={e => update('education', e.target.value)}>
                  <option value="">{language === 'ta' ? 'தேர்வு செய்க' : 'Select'}</option>
                  {['noFormalEducation', 'primary', 'middle', 'secondary', 'higherSecondary', 'diploma', 'undergraduate', 'postgraduate', 'doctoral'].map(e => (
                    <option key={e} value={e}>{t(e)}</option>
                  ))}
                </select>
              </div>
              <div className={styles.inputGroup}>
                <label>{t('employment')}</label>
                <select value={form.employment} onChange={e => update('employment', e.target.value)}>
                  <option value="">{language === 'ta' ? 'தேர்வு செய்க' : 'Select'}</option>
                  {['unemployed', 'selfEmployed', 'privateEmployee', 'govEmployee', 'dailyWage', 'homemaker', 'student'].map(e => (
                    <option key={e} value={e}>{t(e)}</option>
                  ))}
                </select>
              </div>
            </div>
          )}

          {step === (user?.role === 'guardian' ? 4 : 3) && (
            <div className={styles.formGrid}>
              <div className={styles.inputGroup}>
                <label>{t('annualIncome')}</label>
                <select value={form.annualIncome} onChange={e => update('annualIncome', e.target.value)}>
                  <option value="">{language === 'ta' ? 'தேர்வு செய்க' : 'Select'}</option>
                  {['below50k', '50kTo1L', '1LTo2L', '2LTo3L', '3LTo5L', 'above5L'].map(i => (
                    <option key={i} value={i}>{t(i)}</option>
                  ))}
                </select>
              </div>
              <div className={styles.inputGroup}>
                <label>{t('community')}</label>
                <select value={form.community} onChange={e => update('community', e.target.value)}>
                  <option value="">{language === 'ta' ? 'தேர்வு செய்க' : 'Select'}</option>
                  {['sc', 'st', 'mbc', 'bc', 'bcm', 'oc'].map(c => (
                    <option key={c} value={c}>{t(c)}</option>
                  ))}
                </select>
              </div>
              <div className={styles.inputGroup}>
                <label>{t('disability')}</label>
                <select value={form.disability} onChange={e => update('disability', e.target.value)}>
                  {['noDisability', 'physicalDisability', 'visualImpairment', 'hearingImpairment', 'intellectualDisability'].map(d => (
                    <option key={d} value={d}>{t(d)}</option>
                  ))}
                </select>
              </div>
            </div>
          )}

          {step === (user?.role === 'guardian' ? 5 : 4) && (
            <div className={styles.formGrid}>
              <div className={styles.inputGroup}>
                <label>{t('district')}</label>
                <select value={form.district} onChange={e => update('district', e.target.value)}>
                  <option value="">{language === 'ta' ? 'தேர்வு செய்க' : 'Select'}</option>
                  {['Chennai', 'Coimbatore', 'Madurai', 'Tiruchirappalli', 'Salem', 'Tirunelveli', 'Erode', 'Vellore', 'Thanjavur', 'Dindigul'].map(d => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
              </div>
              <div className={styles.inputGroup}>
                <label>{t('taluk')}</label>
                <input value={form.taluk} onChange={e => update('taluk', e.target.value)} placeholder={language === 'ta' ? 'வட்டம்' : 'Taluk name'} />
              </div>
              <div className={styles.inputGroup}>
                <label>{t('village')}</label>
                <input value={form.village} onChange={e => update('village', e.target.value)} placeholder={language === 'ta' ? 'கிராமம்/நகரம்' : 'Village/Town'} />
              </div>
            </div>
          )}

          {step === totalSteps && (
            <div className={styles.formGrid}>
              <div className={styles.inputGroup}>
                <label>{t('aadharNumber')}</label>
                <input value={form.aadharNumber} onChange={e => update('aadharNumber', e.target.value.replace(/\D/g, ''))} maxLength={12} placeholder="XXXX XXXX XXXX" />
              </div>
              <div className={styles.inputGroup}>
                <label>{t('rationCardNumber')}</label>
                <input value={form.rationCardNumber} onChange={e => update('rationCardNumber', e.target.value)} />
              </div>
              <div className={styles.inputGroup}>
                <label>{t('bankName')}</label>
                <input value={form.bankName} onChange={e => update('bankName', e.target.value)} />
              </div>
              <div className={styles.inputGroup}>
                <label>{t('accountNumber')}</label>
                <input value={form.accountNumber} onChange={e => update('accountNumber', e.target.value)} type="password" />
              </div>
              <div className={styles.inputGroup}>
                <label>{t('ifscCode')}</label>
                <input value={form.ifscCode} onChange={e => update('ifscCode', e.target.value.toUpperCase())} />
              </div>
            </div>
          )}
        </div>

        {/* Navigation */}
        <div className={styles.wizardNav}>
          {step > 1 && (
            <Button variant="secondary" onClick={() => setStep(s => s - 1)}>
              ← {t('prevStep')}
            </Button>
          )}
          <div style={{ flex: 1 }} />
          {step < totalSteps ? (
            <Button variant="primary" onClick={() => setStep(s => s + 1)}>
              {t('nextStep')} →
            </Button>
          ) : (
            <Button variant="primary" onClick={handleSave}>
              ✓ {t('saveProfile')}
            </Button>
          )}
        </div>
        <button className={styles.skipBtn} onClick={() => { updateProfile({ ...form, profileComplete: false }); onNavigate('schemes'); }}>
          {t('skip')} →
        </button>
      </div>
    </div>
  );
}

// ─── Schemes Discovery Page ─────────────
function SchemesPage({ onNavigate, t, language, initialFilters }) {
  const { user, isProfileComplete } = useAuth();
  const [query, setQuery] = useState('');
  const [filters, setFilters] = useState(initialFilters || {});
  const [showFilters, setShowFilters] = useState(false);

  const recs = isProfileComplete ? getRecommendations(user, schemes) : null;
  const searchResults = searchSchemes(query, filters, schemes, language);

  const displaySchemes = recs
    ? recs.filter(r => {
      if (!query && Object.keys(filters).length === 0) return true;
      return searchResults.some(s => s.id === r.scheme.id);
    })
    : searchResults.map(s => ({ scheme: s, score: 0 }));

  return (
    <div className={styles.schemesPage}>
      {/* Search */}
      <div className={styles.searchSection}>
        <div className={styles.searchBar}>
          <span className={styles.searchIcon}>🔍</span>
          <input
            type="text"
            placeholder={t('searchSchemes')}
            value={query}
            onChange={e => setQuery(e.target.value)}
            className={styles.searchInput}
          />
          <button className={styles.filterToggle} onClick={() => setShowFilters(!showFilters)}>
            ⚙️ {t('filter')}
          </button>
        </div>

        {showFilters && (
          <div className={styles.filterPanel}>
            <div className={styles.filterGroup}>
              <label>{t('benefitType')}</label>
              <select value={filters.benefitType || ''} onChange={e => setFilters(f => ({ ...f, benefitType: e.target.value || undefined }))}>
                <option value="">{language === 'ta' ? 'அனைத்தும்' : 'All'}</option>
                {['cash', 'educationTag', 'health', 'skill', 'housing', 'marriage', 'employment_tag', 'loan'].map(b => (
                  <option key={b} value={b}>{t(b)}</option>
                ))}
              </select>
            </div>
            <div className={styles.filterGroup}>
              <label>{t('community')}</label>
              <select value={filters.community || ''} onChange={e => setFilters(f => ({ ...f, community: e.target.value || undefined }))}>
                <option value="">{language === 'ta' ? 'அனைத்தும்' : 'All'}</option>
                {['sc', 'st', 'mbc', 'bc', 'bcm', 'oc'].map(c => (
                  <option key={c} value={c}>{t(c)}</option>
                ))}
              </select>
            </div>
            <div className={styles.filterGroup}>
              <label>{t('sortBy')}</label>
              <select value={filters.sortBy || ''} onChange={e => setFilters(f => ({ ...f, sortBy: e.target.value || undefined }))}>
                <option value="">{t('mostRelevant')}</option>
                <option value="deadline">{t('deadlineApproaching')}</option>
                <option value="newest">{t('newest')}</option>
              </select>
            </div>
            <Button variant="ghost" size="sm" onClick={() => setFilters({})}>
              {language === 'ta' ? 'அழி' : 'Clear'}
            </Button>
          </div>
        )}
      </div>

      {/* Results */}
      <div className={styles.schemesGrid}>
        {displaySchemes.length > 0 ? (
          displaySchemes.map((item) => (
            <SchemeCard
              key={item.scheme.id}
              scheme={item.scheme}
              recommendation={recs ? item : null}
              onViewDetails={(s) => onNavigate('schemeDetail', { scheme: s })}
              onApply={(s) => onNavigate('apply', { scheme: s })}
            />
          ))
        ) : (
          <div className={styles.emptyState}>
            <span className={styles.emptyIcon}>📋</span>
            <p>{t('noSchemesFound')}</p>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Scheme Detail Modal ─────────────
function SchemeDetail({ scheme, onBack, onApply, t, language }) {
  const { user, isAuthenticated } = useAuth();
  const eligibility = isAuthenticated ? checkEligibility(scheme.id, user) : null;

  return (
    <div className={styles.detailPage}>
      <button className={styles.backBtn} onClick={onBack}>← {t('back')}</button>

      <div className={styles.detailHeader}>
        <span className={styles.detailIcon}>{scheme.icon}</span>
        <div>
          <h1 className={styles.detailTitle}>{scheme.name[language]}</h1>
          <p className={styles.detailDept}>{scheme.department[language]}</p>
        </div>
      </div>

      <div className={styles.detailTags}>
        {scheme.benefitTags.map(tag => <Badge key={tag} tag={tag} label={t(tag)} size="md" />)}
      </div>

      <div className={styles.detailAmount}>
        <span>💰</span> <strong>{scheme.benefitAmount}</strong>
      </div>

      <div className={styles.detailSection}>
        <h3>{language === 'ta' ? 'விளக்கம்' : 'Description'}</h3>
        <p>{scheme.description[language]}</p>
      </div>

      {eligibility && (
        <div className={`${styles.eligibilityCard} ${eligibility.isEligible ? styles.eligCardPass : styles.eligCardFail}`}>
          <h3>{eligibility.isEligible ? `✅ ${t('youAreEligible')}` : `⚠️ ${t('checkEligibility')}`}</h3>
          <div className={styles.eligScore}>
            <div className={styles.eligScoreBar}>
              <div className={styles.eligScoreFill} style={{ width: `${eligibility.score}%` }} />
            </div>
            <span>{eligibility.score}%</span>
          </div>
          {eligibility.reasons.length > 0 && (
            <div className={styles.eligReasons}>
              <h4>{t('whyRecommended')}</h4>
              <ul>{eligibility.reasons.map((r, i) => <li key={i}>✓ {r[language]}</li>)}</ul>
            </div>
          )}
          {eligibility.missingReqs.length > 0 && (
            <div className={styles.eligMissing}>
              <h4>{t('notEligibleReason')}</h4>
              <ul>{eligibility.missingReqs.map((r, i) => <li key={i}>✗ {r[language]}</li>)}</ul>
            </div>
          )}
        </div>
      )}

      <div className={styles.detailSection}>
        <h3>{t('eligibility')}</h3>
        <ul className={styles.rulesList}>
          {scheme.eligibility.rules.map((r, i) => <li key={i}>{r[language]}</li>)}
        </ul>
      </div>

      <div className={styles.detailSection}>
        <h3>{t('requiredDocuments')}</h3>
        <ul className={styles.docsList}>
          {scheme.requiredDocuments.map((d, i) => <li key={i}>📄 {d[language]}</li>)}
        </ul>
      </div>

      <div className={styles.detailActions}>
        <Button variant="primary" size="lg" fullWidth onClick={() => onApply(scheme)}>
          {t('applyNow')} →
        </Button>
      </div>
    </div>
  );
}

// ─── Application Flow ─────────────
function ApplyPage({ scheme, onBack, onNavigate, t, language }) {
  const { user } = useAuth();
  const { addApplication } = useApp();
  const [step, setStep] = useState(1);
  const [docs, setDocs] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const eligibility = checkEligibility(scheme.id, user);

  const handleSubmit = () => {
    addApplication({
      schemeId: scheme.id,
      schemeName: scheme.name.en,
      schemeNameTa: scheme.name.ta,
      schemeIcon: scheme.icon,
      userId: user?.id,
      documents: docs,
    });
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className={styles.successPage}>
        <div className={styles.successCard}>
          <div className={styles.successIcon}>🎉</div>
          <h2>{t('applicationSubmitted')}</h2>
          <p>{scheme.name[language]}</p>
          <div className={styles.successActions}>
            <Button variant="primary" onClick={() => onNavigate('applications')}>
              {t('trackApplication')}
            </Button>
            <Button variant="secondary" onClick={() => onNavigate('schemes')}>
              {t('allSchemes')}
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.applyPage}>
      <button className={styles.backBtn} onClick={onBack}>← {t('back')}</button>
      <h2>{t('applyForScheme')}: {scheme.name[language]}</h2>

      {/* Steps */}
      <div className={styles.applySteps}>
        {[t('eligibilityCheck'), t('documentUpload'), t('reviewSubmit')].map((label, i) => (
          <div key={i} className={`${styles.applyStep} ${i + 1 <= step ? styles.applyStepActive : ''}`}>
            <div className={styles.applyStepDot}>{i + 1 < step ? '✓' : i + 1}</div>
            <span>{label}</span>
          </div>
        ))}
      </div>

      {step === 1 && (
        <div className={styles.applyContent}>
          <div className={`${styles.eligibilityCard} ${eligibility?.isEligible ? styles.eligCardPass : styles.eligCardFail}`}>
            <h3>{eligibility?.isEligible ? `✅ ${t('youAreEligible')}` : `⚠️ ${t('notEligibleReason')}`}</h3>
            {eligibility?.reasons.map((r, i) => <p key={i} className={styles.eligReason}>✓ {r[language]}</p>)}
            {eligibility?.missingReqs.map((r, i) => <p key={i} className={styles.eligMissing}>✗ {r[language]}</p>)}
          </div>
          <Button variant="primary" size="lg" fullWidth onClick={() => setStep(2)}>
            {t('continue_')} →
          </Button>
        </div>
      )}

      {step === 2 && (
        <div className={styles.applyContent}>
          <h3>{t('requiredDocuments')}</h3>
          {scheme.requiredDocuments.map((doc, i) => (
            <div key={i} className={styles.docUpload}>
              <span className={styles.docName}>📄 {doc[language]}</span>
              <label className={styles.uploadBtn}>
                {docs[doc.en] ? '✅ ' + (language === 'ta' ? 'பதிவேற்றப்பட்டது' : 'Uploaded') : t('uploadDocument')}
                <input type="file" hidden onChange={e => { if (e.target.files[0]) setDocs(d => ({ ...d, [doc.en]: e.target.files[0].name })); }} />
              </label>
            </div>
          ))}
          <div className={styles.applyNav}>
            <Button variant="secondary" onClick={() => setStep(1)}>← {t('prevStep')}</Button>
            <Button variant="primary" onClick={() => setStep(3)}>{t('nextStep')} →</Button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className={styles.applyContent}>
          <h3>{t('reviewApplication')}</h3>
          <div className={styles.reviewCard}>
            <p><strong>{language === 'ta' ? 'திட்டம்' : 'Scheme'}:</strong> {scheme.name[language]}</p>
            <p><strong>{language === 'ta' ? 'பெயர்' : 'Name'}:</strong> {user?.name || '-'}</p>
            <p><strong>{language === 'ta' ? 'வயது' : 'Age'}:</strong> {user?.age || '-'}</p>
            <p><strong>{language === 'ta' ? 'மாவட்டம்' : 'District'}:</strong> {user?.district || '-'}</p>
            <h4>{t('requiredDocuments')}</h4>
            {Object.entries(docs).map(([name, file]) => <p key={name}>📄 {name}: {file}</p>)}
            {Object.keys(docs).length === 0 && <p className={styles.dimText}>{language === 'ta' ? 'ஆவணங்கள் ஏதும் பதிவேற்றப்படவில்லை' : 'No documents uploaded'}</p>}
          </div>
          <div className={styles.applyNav}>
            <Button variant="secondary" onClick={() => setStep(2)}>← {t('prevStep')}</Button>
            <Button variant="primary" size="lg" onClick={handleSubmit}>✓ {t('submitApplication')}</Button>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Applications Tracker ─────────────
function ApplicationsPage({ onNavigate, t, language }) {
  const { applications } = useApp();

  if (applications.length === 0) {
    return (
      <div className={styles.emptyPage}>
        <div className={styles.emptyState}>
          <span className={styles.emptyIcon}>📄</span>
          <h3>{t('noApplications')}</h3>
          <p>{t('startApplying')}</p>
          <Button variant="primary" onClick={() => onNavigate('schemes')}>{t('allSchemes')}</Button>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.appsPage}>
      <h2>{t('myApplications')}</h2>
      <div className={styles.appsList}>
        {applications.map(app => (
          <div key={app.id} className={styles.appCard}>
            <div className={styles.appHeader}>
              <span className={styles.appIcon}>{app.schemeIcon}</span>
              <div className={styles.appMeta}>
                <h4>{language === 'ta' ? app.schemeNameTa : app.schemeName}</h4>
                <span className={styles.appDate}>{new Date(app.submittedAt).toLocaleDateString(language === 'ta' ? 'ta-IN' : 'en-IN')}</span>
              </div>
              <StatusBadge status={app.status} />
            </div>
            <div className={styles.appTimeline}>
              {app.timeline.map((t_, i) => (
                <div key={i} className={styles.timelineItem}>
                  <div className={styles.timelineDot} />
                  <div>
                    <span className={styles.timelineStatus}>{t_.status}</span>
                    <span className={styles.timelineDate}>{new Date(t_.date).toLocaleDateString()}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Admin Dashboard ─────────────
// AdminDashboard is now imported from '@/components/admin/AdminDashboard'

// ─── Profile Page ─────────────
function ProfilePage({ onNavigate, t, language }) {
  const { user, logout } = useAuth();

  const fields = [
    { label: t('fullName'), value: user?.name },
    { label: t('age'), value: user?.age },
    { label: t('gender'), value: user?.gender ? t(user.gender) : '' },
    { label: t('maritalStatus'), value: user?.maritalStatus ? t(user.maritalStatus) : '' },
    { label: t('education'), value: user?.education ? t(user.education) : '' },
    { label: t('employment'), value: user?.employment ? t(user.employment) : '' },
    { label: t('annualIncome'), value: user?.annualIncome ? t(user.annualIncome) : '' },
    { label: t('community'), value: user?.community ? t(user.community) : '' },
    { label: t('district'), value: user?.district },
    { label: t('mobileNumber'), value: user?.mobile },
  ];

  return (
    <div className={styles.profilePage}>
      <div className={styles.profileHeader}>
        <div className={styles.profileAvatar}>
          {user?.name ? user.name.charAt(0).toUpperCase() : '👤'}
        </div>
        <h2>{user?.name || (language === 'ta' ? 'பயனர்' : 'User')}</h2>
        <p className={styles.profileRole}>{user?.role === 'guardian' ? t('guardian') : t('woman')}</p>
      </div>

      <div className={styles.profileFields}>
        {fields.map((f, i) => (
          <div key={i} className={styles.profileField}>
            <span className={styles.profileLabel}>{f.label}</span>
            <span className={styles.profileValue}>{f.value || '-'}</span>
          </div>
        ))}
      </div>

      <div className={styles.profileActions}>
        <Button variant="secondary" fullWidth onClick={() => onNavigate('profileWizard')}>
          ✏️ {t('edit')} {t('profile')}
        </Button>
        <Button variant="danger" fullWidth onClick={logout}>
          {t('logout')}
        </Button>
      </div>
    </div>
  );
}

// ─── Main App ─────────────
export default function MainApp() {
  const { language, t } = useLanguage();
  const { user, isAuthenticated, isAdmin, loading } = useAuth();
  const [page, setPage] = useState('home');
  const [pageData, setPageData] = useState({});

  const navigate = useCallback((newPage, data = {}) => {
    setPage(newPage);
    setPageData(data);
    window.scrollTo(0, 0);
  }, []);

  if (loading) {
    return (
      <div className={styles.loadingScreen}>
        <div className={styles.loadingContainer}>
          {/* Orbital dots */}
          <div className={styles.orbitalRing}>
            <span className={styles.orbitalDot} style={{ '--i': 0 }} />
            <span className={styles.orbitalDot} style={{ '--i': 1 }} />
            <span className={styles.orbitalDot} style={{ '--i': 2 }} />
            <span className={styles.orbitalDot} style={{ '--i': 3 }} />
            <span className={styles.orbitalDot} style={{ '--i': 4 }} />
            <span className={styles.orbitalDot} style={{ '--i': 5 }} />
          </div>
          {/* Logo */}
          <img src="/logo.png" alt="TN Magalir" className={styles.loadingLogo} />
        </div>
        <p className={styles.loadingText}>{t('loading')}</p>
        <div className={styles.loadingBar}>
          <div className={styles.loadingBarFill} />
        </div>
      </div>
    );
  }

  const renderPage = () => {
    switch (page) {
      case 'home':
        return <LandingPage onNavigate={navigate} language={language} t={t} />;
      case 'login':
        return <LoginPage onNavigate={navigate} t={t} language={language} />;
      case 'profileWizard':
        return <ProfileWizard onNavigate={navigate} t={t} language={language} />;
      case 'schemes':
        return <SchemesPage onNavigate={navigate} t={t} language={language} initialFilters={pageData} />;
      case 'schemeDetail':
        return <SchemeDetail scheme={pageData.scheme} onBack={() => navigate('schemes')} onApply={(s) => navigate('apply', { scheme: s })} t={t} language={language} />;
      case 'apply':
        return isAuthenticated
          ? <ApplyPage scheme={pageData.scheme} onBack={() => navigate('schemeDetail', { scheme: pageData.scheme })} onNavigate={navigate} t={t} language={language} />
          : <LoginPage onNavigate={navigate} t={t} language={language} />;
      case 'applications':
        return isAuthenticated
          ? <ApplicationsPage onNavigate={navigate} t={t} language={language} />
          : <LoginPage onNavigate={navigate} t={t} language={language} />;
      case 'profile':
        return isAuthenticated
          ? <ProfilePage onNavigate={navigate} t={t} language={language} />
          : <LoginPage onNavigate={navigate} t={t} language={language} />;
      case 'admin':
        return isAdmin
          ? <AdminDashboard onNavigate={navigate} t={t} language={language} />
          : <LoginPage onNavigate={navigate} t={t} language={language} />;
      case 'notifications':
        return <div className={styles.emptyPage}><div className={styles.emptyState}><span className={styles.emptyIcon}>🔔</span><h3>{t('noNotifications')}</h3></div></div>;
      case 'settings':
        return <SettingsPage t={t} language={language} />;
      default:
        return <LandingPage onNavigate={navigate} language={language} t={t} />;
    }
  };

  return (
    <div className={styles.app}>
      <Header onNavigate={navigate} currentPage={page} />
      <main className={styles.main}>
        {renderPage()}
      </main>
      <BottomNav onNavigate={navigate} currentPage={page} />
    </div>
  );
}

// ─── Settings Page ─────────────
function SettingsPage({ t, language }) {
  const { toggleTheme, toggleFontSize, toggleContrast, isDark, fontSize, contrast } = require('@/context/ThemeContext').useTheme();

  return (
    <div className={styles.settingsPage}>
      <h2>{t('settings')}</h2>
      <div className={styles.settingsList}>
        <div className={styles.settingItem}>
          <span>{language === 'ta' ? 'இருண்ட பயன்முறை' : 'Dark Mode'}</span>
          <button className={`${styles.toggle} ${isDark ? styles.toggleOn : ''}`} onClick={toggleTheme}>
            <span className={styles.toggleKnob} />
          </button>
        </div>
        <div className={styles.settingItem}>
          <span>{language === 'ta' ? 'பெரிய எழுத்து' : 'Large Font'}</span>
          <button className={`${styles.toggle} ${fontSize === 'large' ? styles.toggleOn : ''}`} onClick={toggleFontSize}>
            <span className={styles.toggleKnob} />
          </button>
        </div>
        <div className={styles.settingItem}>
          <span>{language === 'ta' ? 'அதிக வேறுபாடு' : 'High Contrast'}</span>
          <button className={`${styles.toggle} ${contrast === 'high' ? styles.toggleOn : ''}`} onClick={toggleContrast}>
            <span className={styles.toggleKnob} />
          </button>
        </div>
      </div>
    </div>
  );
}
