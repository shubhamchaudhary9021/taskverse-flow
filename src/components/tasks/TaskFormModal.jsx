import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import Modal from '../ui/Modal';
import Button from '../ui/Button';
import FormField from '../ui/FormField';
import { useTasks } from '../../contexts/TasksContext';

const schema = z.object({
  title: z.string().min(1, 'Title is required'),
  description: z.string().optional(),
  priority: z.enum(['low', 'medium', 'high']),
  dueDate: z.string().optional(),
  tags: z.string().optional(),
});

const inputClass =
  'w-full rounded-lg border border-base-border bg-ink/[0.04] px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-dim/50 focus:border-brand-violet focus:outline-none';

/** `editingTask` is null for "create" mode, or a task object for "edit" mode. */
export default function TaskFormModal({ open, onClose, editingTask }) {
  const { addTask, updateTask } = useTasks();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: { title: '', description: '', priority: 'medium', dueDate: '', tags: '' },
  });

  useEffect(() => {
    if (open) {
      reset(
        editingTask
          ? {
              title: editingTask.title,
              description: editingTask.description ?? '',
              priority: editingTask.priority,
              dueDate: editingTask.dueDate ?? '',
              tags: (editingTask.tags ?? []).join(', '),
            }
          : { title: '', description: '', priority: 'medium', dueDate: '', tags: '' }
      );
    }
  }, [open, editingTask, reset]);

  const onSubmit = (data) => {
    const payload = {
      title: data.title,
      description: data.description,
      priority: data.priority,
      dueDate: data.dueDate || null,
      tags: data.tags
        ? data.tags.split(',').map((t) => t.trim()).filter(Boolean)
        : [],
    };
    if (editingTask) {
      updateTask(editingTask.id, payload);
    } else {
      addTask(payload);
    }
    onClose();
  };

  return (
    <Modal open={open} onClose={onClose} title={editingTask ? 'Edit task' : 'New task'}>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
        <FormField label="Title" error={errors.title?.message}>
          <input type="text" className={inputClass} placeholder="What needs to get done?" {...register('title')} />
        </FormField>
        <FormField label="Description">
          <textarea rows={3} className={inputClass} placeholder="Optional details" {...register('description')} />
        </FormField>
        <div className="grid grid-cols-2 gap-4">
          <FormField label="Priority">
            <select className={inputClass} {...register('priority')}>
              <option value="low" className="bg-base-panel">Low</option>
              <option value="medium" className="bg-base-panel">Medium</option>
              <option value="high" className="bg-base-panel">High</option>
            </select>
          </FormField>
          <FormField label="Due date">
            <input type="date" className={inputClass} {...register('dueDate')} />
          </FormField>
        </div>
        <FormField label="Tags (comma separated)">
          <input type="text" className={inputClass} placeholder="work, writing" {...register('tags')} />
        </FormField>
        <div className="flex justify-end gap-3 pt-2">
          <Button type="button" variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="primary">
            {editingTask ? 'Save changes' : 'Create task'}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
