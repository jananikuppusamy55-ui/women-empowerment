'use client';
import { createContext, useContext, useState, useEffect, useCallback } from 'react';

const AppContext = createContext();

export function AppProvider({ children }) {
    const [applications, setApplications] = useState([]);
    const [savedSchemes, setSavedSchemes] = useState([]);
    const [notifications, setNotifications] = useState([]);

    useEffect(() => {
        const savedApps = localStorage.getItem('tn-magalir-applications');
        const savedSch = localStorage.getItem('tn-magalir-saved-schemes');
        const savedNotif = localStorage.getItem('tn-magalir-notifications');
        if (savedApps) try { setApplications(JSON.parse(savedApps)); } catch (e) { }
        if (savedSch) try { setSavedSchemes(JSON.parse(savedSch)); } catch (e) { }
        if (savedNotif) try { setNotifications(JSON.parse(savedNotif)); } catch (e) { }
    }, []);

    const saveToStorage = useCallback((key, data) => {
        localStorage.setItem(key, JSON.stringify(data));
    }, []);

    // Applications
    const addApplication = useCallback((app) => {
        const newApp = {
            ...app,
            id: `app-${Date.now()}`,
            status: 'submitted',
            submittedAt: new Date().toISOString(),
            timeline: [{ status: 'submitted', date: new Date().toISOString(), note: '' }],
        };
        setApplications(prev => {
            const updated = [...prev, newApp];
            saveToStorage('tn-magalir-applications', updated);
            return updated;
        });
        // Add notification
        addNotification({
            type: 'applicationUpdate',
            message: { en: `Application submitted for ${app.schemeName}`, ta: `${app.schemeNameTa} க்கான விண்ணப்பம் சமர்ப்பிக்கப்பட்டது` },
            schemeId: app.schemeId,
        });
        return newApp;
    }, [saveToStorage]);

    const updateApplication = useCallback((appId, updates) => {
        setApplications(prev => {
            const updated = prev.map(a => a.id === appId ? { ...a, ...updates } : a);
            saveToStorage('tn-magalir-applications', updated);
            return updated;
        });
    }, [saveToStorage]);

    // Saved schemes
    const toggleSaveScheme = useCallback((schemeId) => {
        setSavedSchemes(prev => {
            const updated = prev.includes(schemeId) ? prev.filter(id => id !== schemeId) : [...prev, schemeId];
            saveToStorage('tn-magalir-saved-schemes', updated);
            return updated;
        });
    }, [saveToStorage]);

    const isSchSaved = useCallback((schemeId) => savedSchemes.includes(schemeId), [savedSchemes]);

    // Notifications
    const addNotification = useCallback((notif) => {
        const newNotif = {
            ...notif,
            id: `notif-${Date.now()}`,
            read: false,
            createdAt: new Date().toISOString(),
        };
        setNotifications(prev => {
            const updated = [newNotif, ...prev];
            saveToStorage('tn-magalir-notifications', updated);
            return updated;
        });
    }, [saveToStorage]);

    const markNotifRead = useCallback((id) => {
        setNotifications(prev => {
            const updated = prev.map(n => n.id === id ? { ...n, read: true } : n);
            saveToStorage('tn-magalir-notifications', updated);
            return updated;
        });
    }, [saveToStorage]);

    const markAllRead = useCallback(() => {
        setNotifications(prev => {
            const updated = prev.map(n => ({ ...n, read: true }));
            saveToStorage('tn-magalir-notifications', updated);
            return updated;
        });
    }, [saveToStorage]);

    const unreadCount = notifications.filter(n => !n.read).length;

    return (
        <AppContext.Provider value={{
            applications, addApplication, updateApplication,
            savedSchemes, toggleSaveScheme, isSchSaved,
            notifications, addNotification, markNotifRead, markAllRead, unreadCount,
        }}>
            {children}
        </AppContext.Provider>
    );
}

export function useApp() {
    const context = useContext(AppContext);
    if (!context) throw new Error('useApp must be used within an AppProvider');
    return context;
}
