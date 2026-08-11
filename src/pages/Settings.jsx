import { useRef } from 'react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { Download, Upload, RotateCcw, LogOut, Moon, Sun, Monitor } from 'lucide-react';
import GlassCard from '../components/ui/GlassCard';
import Button from '../components/ui/Button';
import Toggle from '../components/ui/Toggle';
import { useTheme } from '../contexts/ThemeContext';
import { useSettings } from '../contexts/SettingsContext';
import { useUser } from '../contexts/UserContext';
import { storageService } from '../services/storageService';

const MODES = [
  { value: 'dark', label: 'Dark', icon: Moon },
  { value: 'light', label: 'Light', icon: Sun },
  { value: 'system', label: 'System', icon: Monitor },
];

const ACCENTS = [
  { value: 'violet', color: '#7C5CFC' },
  { value: 'cyan', color: '#22D3EE' },
  { value: 'emerald', color: '#34D399' },
  { value: 'amber', color: '#F5A623' },
];

export default function Settings() {
  const { mode, setMode, accent, setAccent } = useTheme();
  const { notifications, updateNotifications } = useSettings();
  const { currentUser, logout } = useUser();
  const fileInputRef = useRef(null);

  const handleExport = () => {
    const dump = storageService.exportAll();
    const blob = new Blob([JSON.stringify(dump, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `taskverse-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success('Backup downloaded');
  };

  const handleImportClick = () => fileInputRef.current?.click();

  const handleImportFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        storageService.importAll(parsed);
        toast.success('Data imported -- reloading...');
        setTimeout(() => window.location.reload(), 800);
      } catch {
        toast.error('That file could not be read as a valid backup.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleReset = () => {
    if (window.confirm('This will erase all tasks, habits, XP, and settings. This cannot be undone. Continue?')) {
      storageService.clearAll();
      toast.success('App reset -- reloading...');
      setTimeout(() => window.location.reload(), 800);
    }
  };

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mx-auto max-w-2xl space-y-6">
      <h1 className="font-display text-2xl font-semibold text-ink">Settings</h1>

      <GlassCard className="p-5">
        <h3 className="mb-4 text-sm font-semibold text-ink">Appearance</h3>
        <p className="mb-2 text-xs text-ink-dim">Theme</p>
        <div className="mb-4 flex gap-2">
          {MODES.map(({ value, label, icon: Icon }) => (
            <button
              key={value}
              type="button"
              onClick={() => setMode(value)}
              className={`flex flex-1 items-center justify-center gap-2 rounded-lg border px-3 py-2 text-sm transition-colors ${
                mode === value ? 'border-brand-violet/50 bg-brand-violet/10 text-ink' : 'border-base-border text-ink-dim hover:text-ink'
              }`}
            >
              <Icon size={15} /> {label}
            </button>
          ))}
        </div>
        <p className="mb-2 text-xs text-ink-dim">Accent color</p>
        <div className="flex gap-3">
          {ACCENTS.map((a) => (
            <button
              key={a.value}
              type="button"
              onClick={() => setAccent(a.value)}
              aria-label={`Accent ${a.value}`}
              className={`h-8 w-8 rounded-full border-2 transition-transform ${
                accent === a.value ? 'scale-110 border-ink' : 'border-transparent'
              }`}
              style={{ backgroundColor: a.color }}
            />
          ))}
        </div>
      </GlassCard>

      <GlassCard className="p-5">
        <h3 className="mb-3 text-sm font-semibold text-ink">Notifications</h3>
        <div className="divide-y divide-base-border">
          <Toggle
            label="Task due-date reminders"
            checked={notifications.taskReminders}
            onChange={(v) => updateNotifications({ taskReminders: v })}
          />
          <Toggle
            label="Achievement unlock alerts"
            checked={notifications.achievementAlerts}
            onChange={(v) => updateNotifications({ achievementAlerts: v })}
          />
          <Toggle
            label="Daily digest email"
            checked={notifications.dailyDigest}
            onChange={(v) => updateNotifications({ dailyDigest: v })}
          />
        </div>
      </GlassCard>

      <GlassCard className="p-5">
        <h3 className="mb-3 text-sm font-semibold text-ink">Data</h3>
        <div className="flex flex-wrap gap-3">
          <Button variant="outline" onClick={handleExport}>
            <Download size={15} /> Export data
          </Button>
          <Button variant="outline" onClick={handleImportClick}>
            <Upload size={15} /> Import data
          </Button>
          <input ref={fileInputRef} type="file" accept="application/json" className="hidden" onChange={handleImportFile} />
          <Button variant="outline" className="!border-red-400/40 !text-red-400" onClick={handleReset}>
            <RotateCcw size={15} /> Reset app
          </Button>
        </div>
      </GlassCard>

      <GlassCard className="p-5">
        <h3 className="mb-3 text-sm font-semibold text-ink">Account</h3>
        <p className="mb-4 text-sm text-ink-dim">Signed in as {currentUser?.email}</p>
        <Button variant="outline" onClick={logout}>
          <LogOut size={15} /> Log out
        </Button>
      </GlassCard>
    </motion.div>
  );
}
