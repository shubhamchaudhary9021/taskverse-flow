import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Flame, Trash2, CheckCircle2, Circle } from 'lucide-react';
import GlassCard from '../components/ui/GlassCard';
import Button from '../components/ui/Button';
import HabitHeatmap from '../components/habits/HabitHeatmap';
import AddHabitModal from '../components/habits/AddHabitModal';
import { useHabits } from '../contexts/HabitsContext';
import { toISODate } from '../utils/date';

function completionRate(completions, days = 30) {
  const set = new Set(completions);
  let hit = 0;
  for (let i = 0; i < days; i += 1) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    if (set.has(toISODate(d))) hit += 1;
  }
  return Math.round((hit / days) * 100);
}

export default function Habits() {
  const { habits, toggleToday, deleteHabit, todayCompletionRate } = useHabits();
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mx-auto max-w-4xl space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-semibold text-ink">Habits</h1>
          <p className="text-sm text-ink-dim">{todayCompletionRate}% completed today</p>
        </div>
        <Button variant="primary" onClick={() => setModalOpen(true)}>
          <Plus size={16} /> New habit
        </Button>
      </div>

      {habits.length === 0 ? (
        <GlassCard className="p-10 text-center text-sm text-ink-dim">
          No habits yet -- add your first one to start tracking streaks.
        </GlassCard>
      ) : (
        <div className="space-y-4">
          {habits.map((habit) => (
            <GlassCard key={habit.id} className="p-5">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => toggleToday(habit.id)}
                    aria-label={`Toggle "${habit.title}" for today`}
                    style={{ color: habit.doneToday ? habit.color : undefined }}
                    className="text-ink-dim"
                  >
                    {habit.doneToday ? <CheckCircle2 size={22} /> : <Circle size={22} />}
                  </button>
                  <div>
                    <p className="font-medium text-ink">{habit.title}</p>
                    <p className="text-xs capitalize text-ink-dim">{habit.frequency}</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1 font-mono text-xs text-amber">
                    <Flame size={14} /> {habit.streak} day streak
                  </div>
                  <div className="font-mono text-xs text-ink-dim">{completionRate(habit.completions)}% / 30d</div>
                  <button
                    type="button"
                    onClick={() => {
                      if (window.confirm(`Remove habit "${habit.title}"?`)) deleteHabit(habit.id);
                    }}
                    aria-label="Delete habit"
                    className="rounded-lg p-2 text-ink-dim hover:bg-red-400/10 hover:text-red-400"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>

              <div className="mt-4">
                <HabitHeatmap completions={habit.completions} color={habit.color} />
              </div>
            </GlassCard>
          ))}
        </div>
      )}

      <AddHabitModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </motion.div>
  );
}
