import { motion } from 'framer-motion';
import { Lock } from 'lucide-react';
import GlassCard from '../components/ui/GlassCard';
import { useGamification } from '../contexts/GamificationContext';

export default function Achievements() {
  const { achievements } = useGamification();
  const unlockedCount = achievements.filter((a) => a.unlocked).length;

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mx-auto max-w-5xl space-y-6">
      <div>
        <h1 className="font-display text-2xl font-semibold text-ink">Achievements</h1>
        <p className="text-sm text-ink-dim">
          {unlockedCount} / {achievements.length} unlocked
        </p>
        <div className="mt-3 h-2 w-full max-w-sm overflow-hidden rounded-full bg-base-border">
          <div
            className="h-full bg-brand-gradient transition-all"
            style={{ width: `${(unlockedCount / achievements.length) * 100}%` }}
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {achievements.map((a, i) => (
          <motion.div
            key={a.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <GlassCard
              className={`flex items-center gap-4 p-5 ${a.unlocked ? '' : 'opacity-50 grayscale'}`}
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-violet/10 text-2xl">
                {a.unlocked ? a.icon : <Lock size={20} className="text-ink-dim" />}
              </div>
              <div>
                <p className="font-medium text-ink">{a.title}</p>
                <p className="text-xs text-ink-dim">{a.description}</p>
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
