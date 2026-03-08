'use client';
import styles from './Badge.module.css';

const BADGE_CONFIG = {
    cash: { icon: '💰', color: '#f59e0b' },
    educationTag: { icon: '📚', color: '#6366f1' },
    health: { icon: '🏥', color: '#ef4444' },
    skill: { icon: '🛠️', color: '#8b5cf6' },
    housing: { icon: '🏠', color: '#14b8a6' },
    nutrition: { icon: '🍱', color: '#22c55e' },
    marriage: { icon: '💒', color: '#ec4899' },
    employment_tag: { icon: '💼', color: '#3b82f6' },
    insurance: { icon: '🛡️', color: '#06b6d4' },
    loan: { icon: '🏦', color: '#f97316' },
};

export default function Badge({ tag, size = 'sm', label }) {
    const config = BADGE_CONFIG[tag] || { icon: '📌', color: '#737373' };

    return (
        <span
            className={`${styles.badge} ${styles[size]}`}
            style={{ '--badge-color': config.color }}
        >
            <span className={styles.icon}>{config.icon}</span>
            {label && <span className={styles.label}>{label}</span>}
        </span>
    );
}

export function StatusBadge({ status }) {
    const statusConfig = {
        draft: { label: 'Draft', color: '#737373', icon: '📝' },
        submitted: { label: 'Submitted', color: '#3b82f6', icon: '📤' },
        underReview: { label: 'Under Review', color: '#f59e0b', icon: '🔍' },
        approved: { label: 'Approved', color: '#22c55e', icon: '✅' },
        rejected: { label: 'Rejected', color: '#ef4444', icon: '❌' },
        clarificationNeeded: { label: 'Clarification', color: '#f97316', icon: '❓' },
    };

    const cfg = statusConfig[status] || statusConfig.draft;

    return (
        <span className={styles.statusBadge} style={{ '--badge-color': cfg.color }}>
            <span>{cfg.icon}</span>
            <span>{cfg.label}</span>
        </span>
    );
}
