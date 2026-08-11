import { useState } from 'react';
import { motion } from 'framer-motion';
import { Pencil, Check, Coins, Zap, ListChecks, Flame } from 'lucide-react';
import toast from 'react-hot-toast';
import GlassCard from '../components/ui/GlassCard';
import { useUser } from '../contexts/UserContext';
import { useGamification } from '../contexts/GamificationContext';

export default function Profile() {
  const { currentUser, updateProfile } = useUser();
  const { xp, level, xpIntoLevel, xpForNextLevel, coins, streak, achievements, todayStats } = useGamification();
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(currentUser?.name ?? '');

  const unlockedBadges = achievements.filter((a) => a.unlocked);

  const handleSave = () => {
    if (!name.trim()) return;
    updateProfile({ name: name.trim() });
    setEditing(false);
    toast.success('Profile updated');
  };

  const stats = [
    { icon: ListChecks, label: 'Tasks completed', value: todayStats.tasksCompleted, accent: 'text-emerald' },
    { icon: Zap, label: 'Total XP', value: xp, accent: 'text-brand-cyan' },
    { icon: Coins, label: 'Coins', value: coins, accent: 'text-amber' },
    { icon: Flame, label: 'Day streak', value: streak, accent: 'text-amber' },
  ];

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mx-auto max-w-3xl space-y-6">
      <GlassCard glow className="flex flex-col items-center gap-4 p-8 text-center sm:flex-row sm:text-left">
        <span
          className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full font-display text-3xl font-semibold text-white"
          style={{ background: currentUser?.avatarColor ?? '#7C5CFC' }}
        >
          {currentUser?.name?.charAt(0)?.toUpperCase() ?? '?'}
        </span>
        <div className="flex-1">
          {editing ? (
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="rounded-lg border border-base-border bg-ink/[0.04] px-3 py-1.5 text-lg font-semibold text-ink focus:border-brand-violet focus:outline-none"
              />
              <button type="button" onClick={handleSave} aria-label="Save name" className="text-emerald">
                <Check size={20} />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <h1 className="font-display text-2xl font-semibold text-ink">{currentUser?.name}</h1>
              <button type="button" onClick={() => setEditing(true)} aria-label="Edit name" className="text-ink-dim hover:text-ink">
                <Pencil size={15} />
              </button>
            </div>
          )}
          <p className="text-sm text-ink-dim">{currentUser?.email}</p>
          <div className="mt-3">
            <div className="flex items-center justify-between text-xs text-ink-dim">
              <span>Level {level}</span>
              <span>{xpIntoLevel}/{xpForNextLevel} XP</span>
            </div>
            <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-base-border">
              <div className="h-full bg-brand-gradient" style={{ width: `${(xpIntoLevel / xpForNextLevel) * 100}%` }} />
            </div>
          </div>
        </div>
      </GlassCard>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <GlassCard key={s.label} className="flex items-center gap-3 p-4">
            <s.icon size={18} className={s.accent} />
            <div>
              <p className="font-mono text-lg font-semibold text-ink">{s.value}</p>
              <p className="text-[11px] text-ink-dim">{s.label}</p>
            </div>
          </GlassCard>
        ))}
      </div>

      <GlassCard className="p-5">
        <h3 className="mb-4 text-sm font-semibold text-ink">Badges ({unlockedBadges.length})</h3>
        {unlockedBadges.length === 0 ? (
          <p className="text-sm text-ink-dim">Complete tasks and habits to start earning badges.</p>
        ) : (
          <div className="flex flex-wrap gap-3">
            {unlockedBadges.map((b) => (
              <div key={b.id} className="flex items-center gap-2 rounded-full border border-base-border bg-ink/[0.02] px-3 py-1.5 text-sm">
                <span>{b.icon}</span>
                <span className="text-ink-dim">{b.title}</span>
              </div>
            ))}
          </div>
        )}
      </GlassCard>
    </motion.div>
  );
}
