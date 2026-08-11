import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  isSameMonth,
  isToday,
  isSameDay,
  format,
  addMonths,
  subMonths,
} from 'date-fns';
import { ChevronLeft, ChevronRight, Circle, CheckCircle2 } from 'lucide-react';
import GlassCard from '../components/ui/GlassCard';
import { useTasks } from '../contexts/TasksContext';
import { toISODate } from '../utils/date';

export default function Calendar() {
  const { tasks, toggleComplete } = useTasks();
  const [viewMonth, setViewMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());

  const days = useMemo(() => {
    const start = startOfWeek(startOfMonth(viewMonth), { weekStartsOn: 1 });
    const end = endOfWeek(endOfMonth(viewMonth), { weekStartsOn: 1 });
    return eachDayOfInterval({ start, end });
  }, [viewMonth]);

  const tasksByDate = useMemo(() => {
    const map = new Map();
    tasks.forEach((t) => {
      if (!t.dueDate) return;
      if (!map.has(t.dueDate)) map.set(t.dueDate, []);
      map.get(t.dueDate).push(t);
    });
    return map;
  }, [tasks]);

  const selectedTasks = tasksByDate.get(toISODate(selectedDate)) ?? [];

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mx-auto max-w-6xl space-y-6">
      <div>
        <h1 className="font-display text-2xl font-semibold text-ink">Calendar</h1>
        <p className="text-sm text-ink-dim">Tasks plotted by due date -- click a day to see details.</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
        <GlassCard className="p-5">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-display text-lg font-semibold text-ink">{format(viewMonth, 'MMMM yyyy')}</h2>
            <div className="flex gap-1">
              <button
                type="button"
                onClick={() => setViewMonth((m) => subMonths(m, 1))}
                aria-label="Previous month"
                className="rounded-lg p-2 text-ink-dim hover:bg-ink/5 hover:text-ink"
              >
                <ChevronLeft size={16} />
              </button>
              <button
                type="button"
                onClick={() => setViewMonth((m) => addMonths(m, 1))}
                aria-label="Next month"
                className="rounded-lg p-2 text-ink-dim hover:bg-ink/5 hover:text-ink"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-7 gap-1 text-center text-xs text-ink-dim">
            {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d) => (
              <span key={d}>{d}</span>
            ))}
          </div>
          <div className="mt-2 grid grid-cols-7 gap-1">
            {days.map((day) => {
              const iso = toISODate(day);
              const inMonth = isSameMonth(day, viewMonth);
              const dayTasks = tasksByDate.get(iso) ?? [];
              const isSelected = isSameDay(day, selectedDate);
              return (
                <button
                  type="button"
                  key={iso}
                  onClick={() => setSelectedDate(day)}
                  className={`flex h-16 flex-col items-center justify-start rounded-lg border p-1.5 text-xs transition-colors ${
                    isSelected
                      ? 'border-brand-violet bg-brand-violet/10'
                      : isToday(day)
                      ? 'border-brand-cyan/50'
                      : 'border-transparent hover:border-base-border'
                  } ${inMonth ? 'text-ink' : 'text-ink-dim/30'}`}
                >
                  <span className={isToday(day) ? 'font-semibold text-brand-cyan' : ''}>{format(day, 'd')}</span>
                  {dayTasks.length > 0 && (
                    <span className="mt-1 flex gap-0.5">
                      {dayTasks.slice(0, 3).map((t) => (
                        <span
                          key={t.id}
                          className={`h-1.5 w-1.5 rounded-full ${t.completed ? 'bg-emerald' : 'bg-brand-cyan'}`}
                        />
                      ))}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </GlassCard>

        <GlassCard className="p-5">
          <h3 className="mb-4 text-sm font-semibold text-ink">{format(selectedDate, 'EEEE, MMM d')}</h3>
          {selectedTasks.length === 0 ? (
            <p className="text-sm text-ink-dim">No tasks due this day.</p>
          ) : (
            <ul className="space-y-2">
              {selectedTasks.map((task) => (
                <li key={task.id} className="flex items-center gap-2 rounded-lg border border-base-border bg-ink/[0.02] px-3 py-2">
                  <button type="button" onClick={() => toggleComplete(task.id)} className="text-ink-dim hover:text-emerald">
                    {task.completed ? <CheckCircle2 size={16} className="text-emerald" /> : <Circle size={16} />}
                  </button>
                  <span className={`flex-1 truncate text-sm ${task.completed ? 'text-ink-dim line-through' : 'text-ink'}`}>
                    {task.title}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </GlassCard>
      </div>
    </motion.div>
  );
}
