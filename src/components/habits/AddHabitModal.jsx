import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import Modal from '../ui/Modal';
import Button from '../ui/Button';
import FormField from '../ui/FormField';
import { useHabits } from '../../contexts/HabitsContext';

const schema = z.object({
  title: z.string().min(1, 'Title is required'),
  frequency: z.enum(['daily', 'weekly', 'monthly']),
  color: z.string(),
});

const inputClass =
  'w-full rounded-lg border border-base-border bg-ink/[0.04] px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-dim/50 focus:border-brand-violet focus:outline-none';

const COLORS = ['#7C5CFC', '#22D3EE', '#34D399', '#F5A623'];

export default function AddHabitModal({ open, onClose }) {
  const { addHabit } = useHabits();
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors },
  } = useForm({ resolver: zodResolver(schema), defaultValues: { title: '', frequency: 'daily', color: COLORS[0] } });

  const selectedColor = watch('color');

  const onSubmit = (data) => {
    addHabit(data);
    reset({ title: '', frequency: 'daily', color: COLORS[0] });
    onClose();
  };

  return (
    <Modal open={open} onClose={onClose} title="New habit">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
        <FormField label="Title" error={errors.title?.message}>
          <input type="text" className={inputClass} placeholder="e.g. Morning workout" {...register('title')} />
        </FormField>
        <FormField label="Frequency">
          <select className={inputClass} {...register('frequency')}>
            <option value="daily" className="bg-base-panel">Daily</option>
            <option value="weekly" className="bg-base-panel">Weekly</option>
            <option value="monthly" className="bg-base-panel">Monthly</option>
          </select>
        </FormField>
        <FormField label="Color">
          <div className="flex gap-2">
            {COLORS.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setValue('color', c)}
                aria-label={`Choose color ${c}`}
                className={`h-8 w-8 rounded-full border-2 transition-all ${
                  selectedColor === c ? 'border-ink scale-110' : 'border-transparent'
                }`}
                style={{ backgroundColor: c }}
              />
            ))}
          </div>
        </FormField>
        <div className="flex justify-end gap-3 pt-2">
          <Button type="button" variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="primary">
            Create habit
          </Button>
        </div>
      </form>
    </Modal>
  );
}
