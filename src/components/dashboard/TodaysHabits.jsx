import { motion } from 'framer-motion';
import { CheckCircle2, Circle, Flame } from 'lucide-react';
import GlassCard from '../ui/GlassCard';
import { useHabits } from '../../contexts/HabitsContext';

export default function TodaysHabits() {
  const { habits, toggleToday } = useHabits();
  const daily = habits.filter((h) => h.frequency === 'daily');

  return (
    <GlassCard className="p-5">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-ink">Today's habits</h3>
        <span className="font-mono text-xs text-ink-dim">
          {daily.filter((h) => h.doneToday).length}/{daily.length}
        </span>
      </div>

      {daily.length === 0 ? (
        <p className="py-6 text-center text-sm text-ink-dim">No daily habits yet.</p>
      ) : (
        <ul className="space-y-2">
          {daily.map((habit, i) => (
            <motion.li
              key={habit.id}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              className="flex items-center gap-3 rounded-lg border border-base-border bg-ink/[0.03] px-3 py-2.5"
            >
              <button
                type="button"
                onClick={() => toggleToday(habit.id)}
                aria-label={`Toggle "${habit.title}" for today`}
                className="shrink-0"
                style={{ color: habit.doneToday ? habit.color : undefined }}
              >
                {habit.doneToday ? <CheckCircle2 size={18} /> : <Circle size={18} className="text-ink-dim" />}
              </button>
              <span className={`flex-1 truncate text-sm ${habit.doneToday ? 'text-ink-dim line-through' : 'text-ink'}`}>
                {habit.title}
              </span>
              <span className="flex items-center gap-1 font-mono text-xs text-amber">
                <Flame size={12} /> {habit.streak}
              </span>
            </motion.li>
          ))}
        </ul>
      )}
    </GlassCard>
  );
}
