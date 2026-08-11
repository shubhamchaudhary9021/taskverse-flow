import { useMemo } from 'react';
import { subDays, format } from 'date-fns';
import { toISODate } from '../../utils/date';

/** Renders a GitHub-style contribution heatmap for one habit's completions. */
export default function HabitHeatmap({ completions, color, weeks = 12 }) {
  const days = useMemo(() => {
    const totalDays = weeks * 7;
    const set = new Set(completions);
    return Array.from({ length: totalDays }, (_, i) => {
      const date = subDays(new Date(), totalDays - 1 - i);
      const iso = toISODate(date);
      return { iso, done: set.has(iso), date };
    });
  }, [completions, weeks]);

  // Group into columns of 7 (weeks), Mon-Sun-ish just by chunking sequentially.
  const columns = [];
  for (let i = 0; i < days.length; i += 7) {
    columns.push(days.slice(i, i + 7));
  }

  return (
    <div className="flex gap-1 overflow-x-auto pb-1">
      {columns.map((col, i) => (
        <div key={i} className="flex flex-col gap-1">
          {col.map((day) => (
            <div
              key={day.iso}
              title={`${format(day.date, 'MMM d')}${day.done ? ' -- done' : ''}`}
              className="h-3 w-3 rounded-sm"
              style={{
                backgroundColor: day.done ? color : 'rgb(var(--c-border))',
                opacity: day.done ? 1 : 0.5,
              }}
            />
          ))}
        </div>
      ))}
    </div>
  );
}
