'use client';
import { useState, useMemo } from 'react';
import { useApp } from '@/context/AppContext';
import { useAuth } from '@/context/AuthContext';
import schemes from '@/data/schemes';
import Button from '@/components/ui/Button';
import { StatusBadge } from '@/components/ui/Badge';
import styles from './AdminDashboard.module.css';

// ─── Simulated Real-time Data ─────────────
function generateRealisticData() {
    const now = new Date();
    const districts = ['Chennai', 'Coimbatore', 'Madurai', 'Tiruchirappalli', 'Salem', 'Tirunelveli', 'Erode', 'Vellore', 'Thanjavur', 'Dindigul'];
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

    return {
        totalUsers: 12847,
        activeUsers: 8934,
        newUsersToday: 47,
        totalApplications: 3264,
        pendingApplications: 312,
        approvedApplications: 2518,
        rejectedApplications: 189,
        underReviewApplications: 245,
        totalDisbursed: '₹4.82 Cr',
        beneficiariesThisMonth: 834,
        schemesActive: schemes.length,
        avgProcessingDays: 4.2,

        // Monthly trend data
        monthlyApplications: months.slice(0, now.getMonth() + 1).map((m, i) => ({
            month: m,
            applications: Math.floor(180 + Math.random() * 200 + i * 15),
            approved: Math.floor(140 + Math.random() * 150 + i * 12),
        })),

        // District-wise data
        districtData: districts.map(d => ({
            name: d,
            users: Math.floor(400 + Math.random() * 1200),
            applications: Math.floor(100 + Math.random() * 500),
            approved: Math.floor(80 + Math.random() * 350),
        })).sort((a, b) => b.applications - a.applications),

        // Top schemes
        topSchemes: schemes.slice(0, 8).map(s => ({
            id: s.id,
            name: s.name,
            icon: s.icon,
            applications: Math.floor(50 + Math.random() * 400),
            approved: Math.floor(30 + Math.random() * 280),
            disbursed: `₹${(Math.random() * 50 + 5).toFixed(1)}L`,
        })).sort((a, b) => b.applications - a.applications),

        // Category breakdown
        categoryBreakdown: [
            { name: 'Marriage Assistance', count: 842, pct: 26, color: '#f97316' },
            { name: 'Education', count: 645, pct: 20, color: '#16a34a' },
            { name: 'Health & Maternity', count: 523, pct: 16, color: '#2563eb' },
            { name: 'Employment & Skill', count: 467, pct: 14, color: '#9333ea' },
            { name: 'Financial Aid', count: 389, pct: 12, color: '#e11d48' },
            { name: 'Housing & Safety', count: 398, pct: 12, color: '#0891b2' },
        ],

        // Recent activity log
        recentActivity: [
            { type: 'application', text: 'New application for Pudhumai Penn Scheme', time: '2 min ago', icon: '📝' },
            { type: 'approval', text: 'Application #APP-3261 approved for Marriage Assistance', time: '8 min ago', icon: '✅' },
            { type: 'user', text: 'New user registered from Coimbatore', time: '12 min ago', icon: '👤' },
            { type: 'disbursement', text: '₹25,000 disbursed to beneficiary in Madurai', time: '18 min ago', icon: '💰' },
            { type: 'application', text: 'New application for Ujjwala Yojana', time: '25 min ago', icon: '📝' },
            { type: 'approval', text: 'Application #APP-3258 approved for Free Bicycle', time: '32 min ago', icon: '✅' },
            { type: 'user', text: '3 new SHG members registered from Salem', time: '45 min ago', icon: '👥' },
            { type: 'rejection', text: 'Application #APP-3255 rejected - incomplete documents', time: '1 hr ago', icon: '❌' },
            { type: 'disbursement', text: '₹18,000 disbursed for Maternity Benefit', time: '1 hr ago', icon: '💰' },
            { type: 'application', text: 'New application for SC/ST Education Fee Waiver', time: '2 hr ago', icon: '📝' },
        ],

        // Demo applications for management
        demoApplications: [
            { id: 'APP-3264', applicant: 'Priya Kumari', age: 22, district: 'Chennai', scheme: 'Pudhumai Penn Scheme', schemeIcon: '🎓', status: 'submitted', date: '2026-02-24', documents: 4 },
            { id: 'APP-3263', applicant: 'Lakshmi Devi', age: 35, district: 'Madurai', scheme: 'Kalaignar Magalir Urimai', schemeIcon: '👩‍👧‍👦', status: 'submitted', date: '2026-02-24', documents: 3 },
            { id: 'APP-3262', applicant: 'Meena S.', age: 28, district: 'Coimbatore', scheme: 'Marriage Assistance', schemeIcon: '💒', status: 'under_review', date: '2026-02-23', documents: 5 },
            { id: 'APP-3261', applicant: 'Kavitha R.', age: 19, district: 'Salem', scheme: 'Free Laptop', schemeIcon: '💻', status: 'approved', date: '2026-02-23', documents: 4 },
            { id: 'APP-3260', applicant: 'Anitha M.', age: 42, district: 'Tiruchirappalli', scheme: 'Widow Pension', schemeIcon: '🕊️', status: 'submitted', date: '2026-02-22', documents: 4 },
            { id: 'APP-3259', applicant: 'Selvi K.', age: 26, district: 'Erode', scheme: 'SHG Micro Credit', schemeIcon: '🤝', status: 'approved', date: '2026-02-22', documents: 5 },
            { id: 'APP-3258', applicant: 'Sangeetha T.', age: 16, district: 'Vellore', scheme: 'Free Bicycle', schemeIcon: '🚲', status: 'approved', date: '2026-02-21', documents: 2 },
            { id: 'APP-3257', applicant: 'Revathi J.', age: 30, district: 'Dindigul', scheme: 'Maternity Benefit', schemeIcon: '🤰', status: 'rejected', date: '2026-02-21', documents: 3 },
            { id: 'APP-3256', applicant: 'Dhanalakshmi P.', age: 48, district: 'Thanjavur', scheme: 'Free Sewing Machine', schemeIcon: '🧵', status: 'under_review', date: '2026-02-20', documents: 4 },
            { id: 'APP-3255', applicant: 'Vasuki N.', age: 23, district: 'Tirunelveli', scheme: 'Stand-Up India', schemeIcon: '🏭', status: 'submitted', date: '2026-02-20', documents: 4 },
        ],
    };
}

// ─── Mini Bar Chart ─────────────
function MiniBarChart({ data, dataKey, maxVal, color = 'var(--primary-500)', height = 120 }) {
    const max = maxVal || Math.max(...data.map(d => d[dataKey]));
    return (
        <div className={styles.miniChart} style={{ height }}>
            {data.map((d, i) => (
                <div key={i} className={styles.miniChartCol}>
                    <div className={styles.miniChartBar} style={{ height: `${(d[dataKey] / max) * 100}%`, background: color }} title={`${d.month}: ${d[dataKey]}`} />
                    <span className={styles.miniChartLabel}>{d.month}</span>
                </div>
            ))}
        </div>
    );
}

// ─── Donut Chart (CSS-only) ─────────────
function DonutChart({ data }) {
    let cumPct = 0;
    const total = data.reduce((s, d) => s + d.count, 0);
    const segments = data.map(d => {
        const start = cumPct;
        cumPct += d.pct;
        return { ...d, start, end: cumPct };
    });
    const gradient = segments.map(s => `${s.color} ${s.start}% ${s.end}%`).join(', ');

    return (
        <div className={styles.donutContainer}>
            <div className={styles.donut} style={{ background: `conic-gradient(${gradient})` }}>
                <div className={styles.donutHole}>
                    <span className={styles.donutTotal}>{total.toLocaleString()}</span>
                    <span className={styles.donutLabel}>Total</span>
                </div>
            </div>
            <div className={styles.donutLegend}>
                {data.map((d, i) => (
                    <div key={i} className={styles.legendItem}>
                        <span className={styles.legendDot} style={{ background: d.color }} />
                        <span className={styles.legendName}>{d.name}</span>
                        <span className={styles.legendVal}>{d.count}</span>
                    </div>
                ))}
            </div>
        </div>
    );
}

// ─── Horizontal Progress Bar ─────────────
function ProgressRow({ label, value, max, color }) {
    const pct = Math.min((value / max) * 100, 100);
    return (
        <div className={styles.progressRow}>
            <div className={styles.progressInfo}>
                <span>{label}</span>
                <span className={styles.progressVal}>{value.toLocaleString()}</span>
            </div>
            <div className={styles.progressTrack}>
                <div className={styles.progressFill} style={{ width: `${pct}%`, background: color || 'var(--primary-500)' }} />
            </div>
        </div>
    );
}

// ─── Main Admin Dashboard ─────────────
export default function AdminDashboard({ onNavigate, t, language }) {
    const { applications, updateApplication } = useApp();
    const [activeTab, setActiveTab] = useState('overview');
    const [appFilter, setAppFilter] = useState('all');
    const [selectedApp, setSelectedApp] = useState(null);

    const data = useMemo(() => generateRealisticData(), []);

    // Merge demo apps with real user apps
    const allApplications = useMemo(() => {
        const real = applications.map(a => ({
            id: a.id,
            applicant: a.userName || 'User',
            age: '-',
            district: a.userDistrict || '-',
            scheme: language === 'ta' ? a.schemeNameTa : a.schemeName,
            schemeIcon: a.schemeIcon,
            status: a.status,
            date: a.submittedAt?.split('T')[0] || '-',
            documents: Object.keys(a.documents || {}).length,
            isReal: true,
            originalId: a.id,
        }));
        return [...real, ...data.demoApplications];
    }, [applications, data, language]);

    const filteredApps = appFilter === 'all' ? allApplications : allApplications.filter(a => a.status === appFilter);

    const tabs = [
        { id: 'overview', icon: '📊', label: language === 'ta' ? 'மேலோட்டம்' : 'Overview' },
        { id: 'applications', icon: '📋', label: language === 'ta' ? 'விண்ணப்பங்கள்' : 'Applications' },
        { id: 'schemes', icon: '📑', label: language === 'ta' ? 'திட்டங்கள்' : 'Schemes' },
        { id: 'analytics', icon: '📈', label: language === 'ta' ? 'பகுப்பாய்வு' : 'Analytics' },
    ];

    const handleStatusUpdate = (appId, newStatus) => {
        if (appId && updateApplication) {
            updateApplication(appId, { status: newStatus });
        }
        setSelectedApp(null);
    };

    return (
        <div className={styles.adminPage}>
            {/* Header */}
            <div className={styles.adminHeader}>
                <div>
                    <h2 className={styles.adminTitle}>{language === 'ta' ? 'நிர்வாக டாஷ்போர்டு' : 'Admin Dashboard'}</h2>
                    <p className={styles.adminSubtitle}>{language === 'ta' ? 'நிகழ்நேர மேலோட்டம் & மேலாண்மை' : 'Real-time overview & management'}</p>
                </div>
                <div className={styles.headerBadge}>
                    <span className={styles.liveDot} /> {language === 'ta' ? 'நிகழ்நேரம்' : 'Live'}
                </div>
            </div>

            {/* Tabs */}
            <div className={styles.tabBar}>
                {tabs.map(tab => (
                    <button
                        key={tab.id}
                        className={`${styles.tab} ${activeTab === tab.id ? styles.tabActive : ''}`}
                        onClick={() => setActiveTab(tab.id)}
                    >
                        <span>{tab.icon}</span> {tab.label}
                    </button>
                ))}
            </div>

            {/* ── OVERVIEW TAB ── */}
            {activeTab === 'overview' && (
                <div className={styles.tabContent}>
                    {/* KPI Cards */}
                    <div className={styles.kpiGrid}>
                        <div className={styles.kpiCard} style={{ '--kpi-color': '#f97316' }}>
                            <div className={styles.kpiIcon}>👥</div>
                            <div className={styles.kpiInfo}>
                                <span className={styles.kpiValue}>{data.totalUsers.toLocaleString()}</span>
                                <span className={styles.kpiLabel}>{language === 'ta' ? 'மொத்த பயனர்கள்' : 'Total Users'}</span>
                            </div>
                            <span className={styles.kpiTrend}>+{data.newUsersToday} {language === 'ta' ? 'இன்று' : 'today'}</span>
                        </div>
                        <div className={styles.kpiCard} style={{ '--kpi-color': '#2563eb' }}>
                            <div className={styles.kpiIcon}>📝</div>
                            <div className={styles.kpiInfo}>
                                <span className={styles.kpiValue}>{data.totalApplications.toLocaleString()}</span>
                                <span className={styles.kpiLabel}>{language === 'ta' ? 'மொத்த விண்ணப்பங்கள்' : 'Total Applications'}</span>
                            </div>
                            <span className={styles.kpiTrend}>{data.pendingApplications} {language === 'ta' ? 'நிலுவை' : 'pending'}</span>
                        </div>
                        <div className={styles.kpiCard} style={{ '--kpi-color': '#16a34a' }}>
                            <div className={styles.kpiIcon}>✅</div>
                            <div className={styles.kpiInfo}>
                                <span className={styles.kpiValue}>{data.approvedApplications.toLocaleString()}</span>
                                <span className={styles.kpiLabel}>{language === 'ta' ? 'அங்கீகரிக்கப்பட்டவை' : 'Approved'}</span>
                            </div>
                            <span className={styles.kpiTrend}>{Math.round(data.approvedApplications / data.totalApplications * 100)}% {language === 'ta' ? 'விகிதம்' : 'rate'}</span>
                        </div>
                        <div className={styles.kpiCard} style={{ '--kpi-color': '#9333ea' }}>
                            <div className={styles.kpiIcon}>💰</div>
                            <div className={styles.kpiInfo}>
                                <span className={styles.kpiValue}>{data.totalDisbursed}</span>
                                <span className={styles.kpiLabel}>{language === 'ta' ? 'மொத்த வழங்கல்' : 'Total Disbursed'}</span>
                            </div>
                            <span className={styles.kpiTrend}>{data.beneficiariesThisMonth} {language === 'ta' ? 'இம்மாதம்' : 'this month'}</span>
                        </div>
                    </div>

                    {/* Two-column layout */}
                    <div className={styles.overviewGrid}>
                        {/* Monthly Trend */}
                        <div className={styles.chartCard}>
                            <h3>{language === 'ta' ? 'மாதாந்திர விண்ணப்ப போக்கு' : 'Monthly Application Trend'}</h3>
                            <MiniBarChart data={data.monthlyApplications} dataKey="applications" color="var(--primary-500)" height={160} />
                        </div>

                        {/* Category Breakdown */}
                        <div className={styles.chartCard}>
                            <h3>{language === 'ta' ? 'வகை வாரி பிரிப்பு' : 'Category Breakdown'}</h3>
                            <DonutChart data={data.categoryBreakdown} />
                        </div>
                    </div>

                    {/* Recent Activity */}
                    <div className={styles.chartCard}>
                        <h3>{language === 'ta' ? 'சமீபத்திய செயல்பாடு' : 'Recent Activity'}</h3>
                        <div className={styles.activityList}>
                            {data.recentActivity.map((a, i) => (
                                <div key={i} className={styles.activityItem}>
                                    <span className={styles.activityIcon}>{a.icon}</span>
                                    <div className={styles.activityInfo}>
                                        <span className={styles.activityText}>{a.text}</span>
                                        <span className={styles.activityTime}>{a.time}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}

            {/* ── APPLICATIONS TAB ── */}
            {activeTab === 'applications' && (
                <div className={styles.tabContent}>
                    {/* Filter bar */}
                    <div className={styles.appFilterBar}>
                        {[
                            { key: 'all', label: language === 'ta' ? 'அனைத்தும்' : 'All', count: allApplications.length },
                            { key: 'submitted', label: language === 'ta' ? 'சமர்ப்பிக்கப்பட்டவை' : 'Submitted', count: allApplications.filter(a => a.status === 'submitted').length },
                            { key: 'under_review', label: language === 'ta' ? 'ஆய்வில்' : 'Under Review', count: allApplications.filter(a => a.status === 'under_review').length },
                            { key: 'approved', label: language === 'ta' ? 'அங்கீகரிக்கப்பட்டவை' : 'Approved', count: allApplications.filter(a => a.status === 'approved').length },
                            { key: 'rejected', label: language === 'ta' ? 'நிராகரிக்கப்பட்டவை' : 'Rejected', count: allApplications.filter(a => a.status === 'rejected').length },
                        ].map(f => (
                            <button key={f.key} className={`${styles.filterBtn} ${appFilter === f.key ? styles.filterActive : ''}`} onClick={() => setAppFilter(f.key)}>
                                {f.label} <span className={styles.filterCount}>{f.count}</span>
                            </button>
                        ))}
                    </div>

                    {/* Applications table */}
                    <div className={styles.tableWrapper}>
                        <table className={styles.appTable}>
                            <thead>
                                <tr>
                                    <th>{language === 'ta' ? 'எண்' : 'ID'}</th>
                                    <th>{language === 'ta' ? 'விண்ணப்பதாரர்' : 'Applicant'}</th>
                                    <th>{language === 'ta' ? 'திட்டம்' : 'Scheme'}</th>
                                    <th>{language === 'ta' ? 'மாவட்டம்' : 'District'}</th>
                                    <th>{language === 'ta' ? 'தேதி' : 'Date'}</th>
                                    <th>{language === 'ta' ? 'நிலை' : 'Status'}</th>
                                    <th>{language === 'ta' ? 'நடவடிக்கை' : 'Action'}</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredApps.map(app => (
                                    <tr key={app.id} className={styles.appRow}>
                                        <td className={styles.appId}>{app.id}</td>
                                        <td>
                                            <div className={styles.applicantCell}>
                                                <span className={styles.applicantName}>{app.applicant}</span>
                                                <span className={styles.applicantMeta}>{language === 'ta' ? `வயது: ${app.age}` : `Age: ${app.age}`}</span>
                                            </div>
                                        </td>
                                        <td>
                                            <div className={styles.schemeCell}>
                                                <span>{app.schemeIcon}</span> {app.scheme}
                                            </div>
                                        </td>
                                        <td>{app.district}</td>
                                        <td className={styles.dateCell}>{app.date}</td>
                                        <td><StatusBadge status={app.status} /></td>
                                        <td>
                                            <button className={styles.actionBtn} onClick={() => setSelectedApp(app)}>
                                                {language === 'ta' ? 'பார்' : 'View'}
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* Application Detail Modal */}
                    {selectedApp && (
                        <div className={styles.modalOverlay} onClick={() => setSelectedApp(null)}>
                            <div className={styles.modalCard} onClick={e => e.stopPropagation()}>
                                <button className={styles.modalClose} onClick={() => setSelectedApp(null)}>✕</button>
                                <h3>{language === 'ta' ? 'விண்ணப்ப விவரங்கள்' : 'Application Details'}</h3>

                                <div className={styles.modalBody}>
                                    <div className={styles.modalField}>
                                        <span className={styles.modalLabel}>{language === 'ta' ? 'எண்' : 'ID'}</span>
                                        <span className={styles.modalValue}>{selectedApp.id}</span>
                                    </div>
                                    <div className={styles.modalField}>
                                        <span className={styles.modalLabel}>{language === 'ta' ? 'விண்ணப்பதாரர்' : 'Applicant'}</span>
                                        <span className={styles.modalValue}>{selectedApp.applicant}</span>
                                    </div>
                                    <div className={styles.modalField}>
                                        <span className={styles.modalLabel}>{language === 'ta' ? 'திட்டம்' : 'Scheme'}</span>
                                        <span className={styles.modalValue}>{selectedApp.schemeIcon} {selectedApp.scheme}</span>
                                    </div>
                                    <div className={styles.modalField}>
                                        <span className={styles.modalLabel}>{language === 'ta' ? 'மாவட்டம்' : 'District'}</span>
                                        <span className={styles.modalValue}>{selectedApp.district}</span>
                                    </div>
                                    <div className={styles.modalField}>
                                        <span className={styles.modalLabel}>{language === 'ta' ? 'தேதி' : 'Date'}</span>
                                        <span className={styles.modalValue}>{selectedApp.date}</span>
                                    </div>
                                    <div className={styles.modalField}>
                                        <span className={styles.modalLabel}>{language === 'ta' ? 'ஆவணங்கள்' : 'Documents'}</span>
                                        <span className={styles.modalValue}>{selectedApp.documents} {language === 'ta' ? 'சமர்ப்பிக்கப்பட்டன' : 'submitted'}</span>
                                    </div>
                                    <div className={styles.modalField}>
                                        <span className={styles.modalLabel}>{language === 'ta' ? 'நிலை' : 'Status'}</span>
                                        <StatusBadge status={selectedApp.status} />
                                    </div>
                                </div>

                                {selectedApp.status === 'submitted' || selectedApp.status === 'under_review' ? (
                                    <div className={styles.modalActions}>
                                        <Button variant="primary" onClick={() => handleStatusUpdate(selectedApp.isReal ? selectedApp.originalId : null, 'approved')}>
                                            ✅ {language === 'ta' ? 'அங்கீகரி' : 'Approve'}
                                        </Button>
                                        <Button variant="danger" onClick={() => handleStatusUpdate(selectedApp.isReal ? selectedApp.originalId : null, 'rejected')}>
                                            ❌ {language === 'ta' ? 'நிராகரி' : 'Reject'}
                                        </Button>
                                    </div>
                                ) : null}
                            </div>
                        </div>
                    )}
                </div>
            )}

            {/* ── SCHEMES TAB ── */}
            {activeTab === 'schemes' && (
                <div className={styles.tabContent}>
                    <div className={styles.schemesHeader}>
                        <h3>{language === 'ta' ? `${schemes.length} திட்டங்கள் செயல்பாட்டில்` : `${schemes.length} Active Schemes`}</h3>
                    </div>

                    <div className={styles.tableWrapper}>
                        <table className={styles.appTable}>
                            <thead>
                                <tr>
                                    <th>#</th>
                                    <th>{language === 'ta' ? 'திட்டம்' : 'Scheme'}</th>
                                    <th>{language === 'ta' ? 'துறை' : 'Department'}</th>
                                    <th>{language === 'ta' ? 'பயன்' : 'Benefit'}</th>
                                    <th>{language === 'ta' ? 'விண்ணப்பங்கள்' : 'Applications'}</th>
                                    <th>{language === 'ta' ? 'நிலை' : 'Status'}</th>
                                </tr>
                            </thead>
                            <tbody>
                                {schemes.map((s, i) => {
                                    const topScheme = data.topSchemes.find(ts => ts.id === s.id);
                                    return (
                                        <tr key={s.id} className={styles.appRow}>
                                            <td className={styles.appId}>{i + 1}</td>
                                            <td>
                                                <div className={styles.schemeCell}>
                                                    <span>{s.icon}</span> {s.name[language]}
                                                </div>
                                            </td>
                                            <td className={styles.deptCell}>{s.department[language]}</td>
                                            <td className={styles.benefitCell}>{s.benefitAmount}</td>
                                            <td>{topScheme ? topScheme.applications : Math.floor(20 + Math.random() * 200)}</td>
                                            <td><span className={styles.statusActive}>{language === 'ta' ? 'செயல்' : 'Active'}</span></td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            {/* ── ANALYTICS TAB ── */}
            {activeTab === 'analytics' && (
                <div className={styles.tabContent}>
                    {/* Quick Stats Row */}
                    <div className={styles.miniStatsRow}>
                        <div className={styles.miniStat}>
                            <span className={styles.miniStatVal}>{data.avgProcessingDays}</span>
                            <span className={styles.miniStatLabel}>{language === 'ta' ? 'சராசரி செயலாக்க நாட்கள்' : 'Avg. Processing Days'}</span>
                        </div>
                        <div className={styles.miniStat}>
                            <span className={styles.miniStatVal}>{Math.round(data.approvedApplications / data.totalApplications * 100)}%</span>
                            <span className={styles.miniStatLabel}>{language === 'ta' ? 'ஒப்புதல் விகிதம்' : 'Approval Rate'}</span>
                        </div>
                        <div className={styles.miniStat}>
                            <span className={styles.miniStatVal}>{data.beneficiariesThisMonth}</span>
                            <span className={styles.miniStatLabel}>{language === 'ta' ? 'இம்மாத பயனாளிகள்' : 'Beneficiaries This Month'}</span>
                        </div>
                        <div className={styles.miniStat}>
                            <span className={styles.miniStatVal}>{data.schemesActive}</span>
                            <span className={styles.miniStatLabel}>{language === 'ta' ? 'செயல்படும் திட்டங்கள்' : 'Active Schemes'}</span>
                        </div>
                    </div>

                    <div className={styles.overviewGrid}>
                        {/* Approvals vs Applications */}
                        <div className={styles.chartCard}>
                            <h3>{language === 'ta' ? 'மாதாந்திர ஒப்புதல் போக்கு' : 'Monthly Approval Trend'}</h3>
                            <MiniBarChart data={data.monthlyApplications} dataKey="approved" color="var(--success-500)" height={160} />
                        </div>

                        {/* Top Schemes by Applications */}
                        <div className={styles.chartCard}>
                            <h3>{language === 'ta' ? 'முதன்மை திட்டங்கள்' : 'Top Schemes by Applications'}</h3>
                            <div className={styles.topSchemesList}>
                                {data.topSchemes.slice(0, 6).map((s, i) => (
                                    <ProgressRow key={i} label={`${s.icon} ${s.name[language]}`} value={s.applications} max={data.topSchemes[0].applications} color={['#f97316', '#16a34a', '#2563eb', '#9333ea', '#e11d48', '#0891b2'][i]} />
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* District-wise */}
                    <div className={styles.chartCard}>
                        <h3>{language === 'ta' ? 'மாவட்ட வாரி விண்ணப்பங்கள்' : 'District-wise Applications'}</h3>
                        <div className={styles.districtGrid}>
                            {data.districtData.map((d, i) => (
                                <div key={i} className={styles.districtCard}>
                                    <span className={styles.districtName}>{d.name}</span>
                                    <div className={styles.districtStats}>
                                        <span>👥 {d.users.toLocaleString()}</span>
                                        <span>📝 {d.applications}</span>
                                        <span>✅ {d.approved}</span>
                                    </div>
                                    <div className={styles.progressTrack}>
                                        <div className={styles.progressFill} style={{ width: `${(d.approved / d.applications) * 100}%`, background: '#16a34a' }} />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
