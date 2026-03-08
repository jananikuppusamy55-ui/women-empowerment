'use client';
import { createContext, useContext, useState, useEffect, useCallback } from 'react';

const AuthContext = createContext();

const DEMO_ADMIN = {
    id: 'admin-001',
    role: 'admin',
    name: 'Admin User',
    email: 'admin@tnmagalir.gov.in',
};

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const savedUser = localStorage.getItem('tn-magalir-user');
        if (savedUser) {
            try {
                setUser(JSON.parse(savedUser));
            } catch (e) {
                localStorage.removeItem('tn-magalir-user');
            }
        }
        setLoading(false);
    }, []);

    const loginWithOtp = useCallback(async (mobile, otp, role = 'woman') => {
        // Demo OTP validation
        if (otp !== '123456') {
            throw new Error('Invalid OTP');
        }
        const userData = {
            id: `user-${Date.now()}`,
            mobile,
            role,
            name: '',
            profileComplete: false,
            createdAt: new Date().toISOString(),
        };
        setUser(userData);
        localStorage.setItem('tn-magalir-user', JSON.stringify(userData));
        return userData;
    }, []);

    const loginAdmin = useCallback(async (email, password) => {
        if (email === 'admin@tnmagalir.gov.in' && password === 'Admin@2026') {
            setUser(DEMO_ADMIN);
            localStorage.setItem('tn-magalir-user', JSON.stringify(DEMO_ADMIN));
            return DEMO_ADMIN;
        }
        throw new Error('Invalid credentials');
    }, []);

    const updateProfile = useCallback((profileData) => {
        const updated = { ...user, ...profileData, profileComplete: true };
        setUser(updated);
        localStorage.setItem('tn-magalir-user', JSON.stringify(updated));
        return updated;
    }, [user]);

    const logout = useCallback(() => {
        setUser(null);
        localStorage.removeItem('tn-magalir-user');
    }, []);

    return (
        <AuthContext.Provider value={{
            user, loading, loginWithOtp, loginAdmin, updateProfile, logout,
            isAuthenticated: !!user,
            isAdmin: user?.role === 'admin',
            isProfileComplete: user?.profileComplete,
        }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) throw new Error('useAuth must be used within an AuthProvider');
    return context;
}
