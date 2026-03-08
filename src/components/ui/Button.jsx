'use client';
import styles from './Button.module.css';

export default function Button({
    children, variant = 'primary', size = 'md', fullWidth = false,
    disabled = false, loading = false, icon, onClick, type = 'button', className = '', ...props
}) {
    return (
        <button
            type={type}
            className={`${styles.btn} ${styles[variant]} ${styles[size]} ${fullWidth ? styles.fullWidth : ''} ${className}`}
            disabled={disabled || loading}
            onClick={onClick}
            {...props}
        >
            {loading ? (
                <span className={styles.spinner} />
            ) : icon ? (
                <span className={styles.icon}>{icon}</span>
            ) : null}
            <span className={styles.text}>{children}</span>
        </button>
    );
}
