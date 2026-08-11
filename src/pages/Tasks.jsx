import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Search } from 'lucide-react';
import GlassCard from '../components/ui/GlassCard';
import Button from '../components/ui/Button';
import TaskRow from '../components/tasks/TaskRow';
import TaskFormModal from '../components/tasks/TaskFormModal';
import { useTasks } from '../contexts/TasksContext';

const PAGE_SIZE = 6;
const selectClass =
  'rounded-lg border border-base-border bg-ink/[0.04] px-3 py-2 text-sm text-ink focus:border-brand-violet focus:outline-none';

export default function Tasks() {
  const { tasks, archivedTasks } = useTasks();
  const [tab, setTab] = useState('active'); // 'active' | 'archived'
  const [search, setSearch] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [sortBy, setSortBy] = useState('dueDate');
  const [page, setPage] = useState(1);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  const source = tab === 'active' ? tasks : archivedTasks;

  const filtered = useMemo(() => {
    let list = source.filter((t) => t.title.toLowerCase().includes(search.toLowerCase()));
    if (priorityFilter !== 'all') list = list.filter((t) => t.priority === priorityFilter);
    if (statusFilter !== 'all') {
      list = list.filter((t) => (statusFilter === 'completed' ? t.completed : !t.completed));
    }
    const sorted = [...list].sort((a, b) => {
      if (sortBy === 'dueDate') return (a.dueDate ?? '9999').localeCompare(b.dueDate ?? '9999');
      if (sortBy === 'priority') {
        const order = { high: 0, medium: 1, low: 2 };
        return order[a.priority] - order[b.priority];
      }
      return b.createdAt.localeCompare(a.createdAt); // newest first
    });
    return sorted;
  }, [source, search, priorityFilter, statusFilter, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const pageItems = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  const openCreate = () => {
    setEditingTask(null);
    setModalOpen(true);
  };
  const openEdit = (task) => {
    setEditingTask(task);
    setModalOpen(true);
  };

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mx-auto max-w-5xl space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-2xl font-semibold text-ink">Tasks</h1>
          <p className="text-sm text-ink-dim">{tasks.length} active &middot; {archivedTasks.length} archived</p>
        </div>
        <Button variant="primary" onClick={openCreate}>
          <Plus size={16} /> New task
        </Button>
      </div>

      <div className="flex gap-2">
        {['active', 'archived'].map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => {
              setTab(t);
              setPage(1);
            }}
            className={`rounded-lg px-4 py-2 text-sm capitalize transition-colors ${
              tab === t ? 'bg-brand-violet/15 text-ink border border-brand-violet/30' : 'text-ink-dim hover:bg-ink/5'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <GlassCard className="p-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-dim" />
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder="Search tasks..."
              className="w-full rounded-lg border border-base-border bg-ink/[0.04] py-2.5 pl-9 pr-3 text-sm text-ink placeholder:text-ink-dim/50 focus:border-brand-violet focus:outline-none"
            />
          </div>
          <select className={selectClass} value={priorityFilter} onChange={(e) => setPriorityFilter(e.target.value)}>
            <option value="all">All priorities</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
          <select className={selectClass} value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
            <option value="all">All statuses</option>
            <option value="completed">Completed</option>
            <option value="open">Open</option>
          </select>
          <select className={selectClass} value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option value="dueDate">Sort: due date</option>
            <option value="priority">Sort: priority</option>
            <option value="created">Sort: newest</option>
          </select>
        </div>
      </GlassCard>

      <div className="space-y-2">
        {pageItems.length === 0 ? (
          <GlassCard className="p-10 text-center text-sm text-ink-dim">
            No tasks match your filters.
          </GlassCard>
        ) : (
          pageItems.map((task) => (
            <TaskRow key={task.id} task={task} onEdit={openEdit} archivedView={tab === 'archived'} />
          ))
        )}
      </div>

      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setPage(p)}
              className={`h-8 w-8 rounded-lg text-sm ${
                p === currentPage ? 'bg-brand-gradient text-white' : 'text-ink-dim hover:bg-ink/5'
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      )}

      <TaskFormModal open={modalOpen} onClose={() => setModalOpen(false)} editingTask={editingTask} />
    </motion.div>
  );
}
