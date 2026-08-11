import { createContext, useContext, useMemo, useState, useEffect, useCallback } from 'react';
import { storageService, STORAGE_KEYS } from '../services/storageService';

const SettingsContext = createContext(null);

const DEFAULT_SETTINGS = {
  notifications: {
    taskReminders: true,
    achievementAlerts: true,
    dailyDigest: false,
  },
  defaultTaskView: 'list',
};

export function SettingsProvider({ children }) {
  const [settings, setSettings] = useState(() => storageService.get(STORAGE_KEYS.SETTINGS, DEFAULT_SETTINGS));

  useEffect(() => {
    storageService.set(STORAGE_KEYS.SETTINGS, settings);
  }, [settings]);

  const updateNotifications = useCallback((patch) => {
    setSettings((prev) => ({ ...prev, notifications: { ...prev.notifications, ...patch } }));
  }, []);

  const setDefaultTaskView = useCallback((view) => {
    setSettings((prev) => ({ ...prev, defaultTaskView: view }));
  }, []);

  const value = useMemo(
    () => ({ ...settings, updateNotifications, setDefaultTaskView }),
    [settings, updateNotifications, setDefaultTaskView]
  );

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
}

export function useSettings() {
  const ctx = useContext(SettingsContext);
  if (!ctx) throw new Error('useSettings must be used within a SettingsProvider');
  return ctx;
}
