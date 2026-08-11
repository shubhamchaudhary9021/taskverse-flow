import { addDays } from 'date-fns';
import { CalendarClock } from 'lucide-react';
import GlassCard from '../ui/GlassCard';
import { useTasks } from '../../contexts/TasksContext';
import { friendlyDate, toISODate, todayISO } from '../../utils/date';

export default function UpcomingDeadlines() {
  const { tasks } = useTasks();
  const today = todayISO();
  const horizon = toISODate(addDays(new Date(), 7));

  const upcoming = tasks
    .filter((t) => !t.completed && t.dueDate && t.dueDate > today && t.dueDate <= horizon)
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate));

  return (
    <GlassCard className="p-5">
      <h3 className="mb-4 text-sm font-semibold text-ink">Upcoming deadlines</h3>
      {upcoming.length === 0 ? (
        <p className="py-6 text-center text-sm text-ink-dim">Nothing on the horizon this week.</p>
      ) : (
        <ul className="space-y-3">
          {upcoming.map((task) => (
            <li key={task.id} className="flex items-center gap-3 text-sm">
              <CalendarClock size={16} className="shrink-0 text-brand-cyan" />
              <span className="flex-1 truncate text-ink">{task.title}</span>
              <span className="shrink-0 font-mono text-xs text-ink-dim">{friendlyDate(task.dueDate)}</span>
            </li>
          ))}
        </ul>
      )}
    </GlassCard>
  );
}
