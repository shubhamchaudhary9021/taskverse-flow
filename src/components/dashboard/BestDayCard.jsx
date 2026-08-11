import { Trophy } from 'lucide-react';
import GlassCard from '../ui/GlassCard';
import { useGamification } from '../../contexts/GamificationContext';
import { friendlyDate } from '../../utils/date';

export default function BestDayCard() {
  const { bestDay } = useGamification();// Get best day information
// Show message if no best day is available
  if (!bestDay) {
    return (
      <GlassCard className="p-5">
        <h3 className="mb-2 text-sm font-semibold text-ink">Best day ever</h3>
        <p className="text-sm text-ink-dim">
          Complete a few tasks or habits and your best day will show up here.
        </p>
      </GlassCard>
    );
  }
// Statistics to display in the card
  const stats = [
    { label: 'Tasks finished', value: bestDay.tasksCompleted },
    { label: 'Habits completed', value: bestDay.habitsCompleted },
    { label: 'XP earned', value: bestDay.xpEarned },
    { label: 'Coins earned', value: bestDay.coinsEarned },
  ];

  return (
    <GlassCard glow className="p-5">
      <div className="flex items-center gap-2">
        <Trophy size={18} className="text-amber" />
        <h3 className="text-sm font-semibold text-ink">Best day ever</h3>
      </div>
      <p className="mt-1 font-mono text-xs text-ink-dim">{friendlyDate(bestDay.date)}</p>
      <div className="mt-4 grid grid-cols-2 gap-3">
        {stats.map((s) => (
          <div key={s.label} className="rounded-lg border border-base-border bg-ink/[0.03] px-3 py-2">
            <p className="font-mono text-lg font-semibold text-ink">{s.value}</p>
            <p className="text-[11px] text-ink-dim">{s.label}</p>
          </div>
        ))}
      </div>
    </GlassCard>
  );
}
