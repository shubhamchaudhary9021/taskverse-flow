import { useState } from 'react';
import { Plus } from 'lucide-react';
import GlassCard from '../ui/GlassCard';
import Button from '../ui/Button';
import { useTasks } from '../../contexts/TasksContext';

const PRIORITIES = ['low', 'medium', 'high'];

export default function QuickAddTask() {
  const { addTask } = useTasks();
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState('medium');
  const [dueDate, setDueDate] = useState('');

  const handleSubmit = (e) => {
    // Prevent page refresh
    e.preventDefault();
    // Don't add empty task
    if (!title.trim()) return;
    addTask({ title, priority, dueDate: dueDate || null });
    // Clear form
    setTitle('');
    setPriority('medium');
    setDueDate('');
  };

  return (
    <GlassCard className="p-5">
      <h3 className="mb-3 text-sm font-semibold text-ink">Quick add task</h3>
      <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="What do you need to do?"
          className="flex-1 rounded-lg border border-base-border bg-ink/[0.04] px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-dim/50 focus:border-brand-violet focus:outline-none"
        />
        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
          className="rounded-lg border border-base-border bg-ink/[0.04] px-3 py-2.5 text-sm text-ink focus:border-brand-violet focus:outline-none"
        >
          {PRIORITIES.map((p) => (
            <option key={p} value={p} className="bg-base-panel">
              {p.charAt(0).toUpperCase() + p.slice(1)}
            </option>
          ))}
        </select>
        <input
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
          className="rounded-lg border border-base-border bg-ink/[0.04] px-3 py-2.5 text-sm text-ink focus:border-brand-violet focus:outline-none"
        />
        <Button type="submit" variant="primary" className="shrink-0">
          <Plus size={16} /> Add
        </Button>
      </form>
    </GlassCard>
  );
}