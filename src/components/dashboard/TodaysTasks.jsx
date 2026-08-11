import { motion } from 'framer-motion';
import { Circle, AlertTriangle } from 'lucide-react';
import GlassCard from '../ui/GlassCard';
import { useTasks } from '../../contexts/TasksContext';
import { isDueToday, isOverdue } from '../../utils/date';

const PRIORITY_DOT = { low: 'bg-ink-dim', medium: 'bg-amber', high: 'bg-red-400' };

export default function TodaysTasks() {
  const { tasks, toggleComplete } = useTasks();
  const relevant = tasks
    .filter((t) => !t.completed && (isDueToday(t.dueDate) || isOverdue(t.dueDate)))
    .sort((a, b) => (a.dueDate ?? '9999').localeCompare(b.dueDate ?? '9999'));

  return (
    <GlassCard className="p-5">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-ink">Today's tasks</h3>
        <span className="font-mono text-xs text-ink-dim">{relevant.length} open</span>
      </div>

      {relevant.length === 0 ? (
        <p className="py-6 text-center text-sm text-ink-dim">Nothing due today -- you're clear. 🎉</p>
      ) : (
        <ul className="space-y-2">
          {relevant.map((task, i) => (
            <motion.li
              key={task.id}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              className="flex items-center gap-3 rounded-lg border border-base-border bg-ink/[0.03] px-3 py-2.5"
            >
              <button
                type="button"
                onClick={() => toggleComplete(task.id)}
                aria-label={`Mark "${task.title}" complete`}
                className="shrink-0 text-ink-dim hover:text-emerald"
              >
                <Circle size={18} />
              </button>
              <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${PRIORITY_DOT[task.priority]}`} />
              <span className="flex-1 truncate text-sm text-ink">{task.title}</span>
              {isOverdue(task.dueDate) && (
                <span className="flex items-center gap-1 text-xs text-red-400">
                  <AlertTriangle size={12} /> overdue
                </span>
              )}
            </motion.li>
          ))}
        </ul>
      )}
    </GlassCard>
  );
}
