import { Circle, CheckCircle2, Pencil, Copy, Archive, ArchiveRestore, Trash2, AlertTriangle } from 'lucide-react';
import { useTasks } from '../../contexts/TasksContext';
import { friendlyDate, isOverdue } from '../../utils/date';

const PRIORITY_STYLES = {
  low: 'bg-ink-dim/20 text-ink-dim',
  medium: 'bg-amber/15 text-amber',
  high: 'bg-red-400/15 text-red-400',
};

export default function TaskRow({ task, onEdit, archivedView = false }) {
  const { toggleComplete, deleteTask, archiveTask, restoreTask, duplicateTask } = useTasks();

  return (
    <div className="flex items-center gap-3 rounded-lg border border-base-border bg-ink/[0.02] px-4 py-3">
      <button
        type="button"
        onClick={() => toggleComplete(task.id)}
        disabled={archivedView}
        aria-label={`Toggle "${task.title}" complete`}
        className="shrink-0 text-ink-dim hover:text-emerald disabled:opacity-40"
      >
        {task.completed ? <CheckCircle2 size={18} className="text-emerald" /> : <Circle size={18} />}
      </button>

      <div className="min-w-0 flex-1">
        <p className={`truncate text-sm ${task.completed ? 'text-ink-dim line-through' : 'text-ink'}`}>{task.title}</p>
        <div className="mt-1 flex flex-wrap items-center gap-2">
          <span className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${PRIORITY_STYLES[task.priority]}`}>
            {task.priority}
          </span>
          {task.tags?.map((tag) => (
            <span key={tag} className="rounded-full bg-brand-violet/10 px-2 py-0.5 text-[11px] text-brand-violet">
              #{tag}
            </span>
          ))}
          {task.dueDate && (
            <span className="text-[11px] text-ink-dim">{friendlyDate(task.dueDate)}</span>
          )}
          {!task.completed && isOverdue(task.dueDate) && (
            <span className="flex items-center gap-1 text-[11px] text-red-400">
              <AlertTriangle size={11} /> overdue
            </span>
          )}
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-1">
        {!archivedView && (
          <>
            <button type="button" onClick={() => onEdit(task)} aria-label="Edit" className="rounded-lg p-2 text-ink-dim hover:bg-ink/5 hover:text-ink">
              <Pencil size={15} />
            </button>
            <button type="button" onClick={() => duplicateTask(task.id)} aria-label="Duplicate" className="rounded-lg p-2 text-ink-dim hover:bg-ink/5 hover:text-ink">
              <Copy size={15} />
            </button>
            <button type="button" onClick={() => archiveTask(task.id)} aria-label="Archive" className="rounded-lg p-2 text-ink-dim hover:bg-ink/5 hover:text-ink">
              <Archive size={15} />
            </button>
          </>
        )}
        {archivedView && (
          <button type="button" onClick={() => restoreTask(task.id)} aria-label="Restore" className="rounded-lg p-2 text-ink-dim hover:bg-ink/5 hover:text-ink">
            <ArchiveRestore size={15} />
          </button>
        )}
        <button
          type="button"
          onClick={() => {
            if (window.confirm(`Delete "${task.title}"? This can't be undone.`)) deleteTask(task.id);
          }}
          aria-label="Delete"
          className="rounded-lg p-2 text-ink-dim hover:bg-red-400/10 hover:text-red-400"
        >
          <Trash2 size={15} />
        </button>
      </div>
    </div>
  );
}
