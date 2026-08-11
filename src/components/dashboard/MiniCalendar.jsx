import { useMemo } from 'react';
import {
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  isSameMonth,
  isToday,
  format,
} from 'date-fns';
import GlassCard from '../ui/GlassCard';
import { useTasks } from '../../contexts/TasksContext';
import { toISODate } from '../../utils/date';

export default function MiniCalendar() {
  const { tasks } = useTasks();
  const today = new Date();
// Create all calendar days for the current month
  const days = useMemo(() => {
    const start = startOfWeek(startOfMonth(today), { weekStartsOn: 1 });
    const end = endOfWeek(endOfMonth(today), { weekStartsOn: 1 });
    return eachDayOfInterval({ start, end });
  }, [today]);
// Store all pending task due dates
  const dueDates = useMemo(() => {
    const set = new Set();
    tasks.forEach((t) => {
      if (t.dueDate && !t.completed) set.add(t.dueDate);
    });
    return set;
  }, [tasks]);

  return (
    <GlassCard className="p-5">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-ink">{format(today, 'MMMM yyyy')}</h3>
      </div>
      <div className="grid grid-cols-7 gap-1 text-center text-[11px] text-ink-dim">
        {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => (
          <span key={i}>{d}</span>
        ))}
      </div>
      <div className="mt-1 grid grid-cols-7 gap-1">
        {days.map((day) => {
          const iso = toISODate(day); // Convert date into ISO format
          const inMonth = isSameMonth(day, today);// Check if day belongs to current month
          const hasDeadline = dueDates.has(iso);
          return (
            <div
              key={iso}
              className={`relative flex h-8 items-center justify-center rounded-lg text-xs ${
                isToday(day)
                  ? 'bg-brand-gradient text-white'
                  : inMonth
                  ? 'text-ink'
                  : 'text-ink-dim/30'
              }`}
            >
              {format(day, 'd')}
              {hasDeadline && !isToday(day) && (
                <span className="absolute bottom-0.5 h-1 w-1 rounded-full bg-brand-cyan" />
              )}
            </div>
          );
        })}
      </div>
    </GlassCard>
  );
}
