import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import GlassCard from '../ui/GlassCard';
import { useGamification } from '../../contexts/GamificationContext';
import { useChartTheme } from '../../hooks/useChartTheme';
import { currentWeekDays, dayLabel } from '../../utils/date';

export default function WeeklyChart() {
  const { history } = useGamification();
  const chartTheme = useChartTheme();

  const data = currentWeekDays().map((iso) => {
    const entry = history[iso];
    return {
      day: dayLabel(iso),
      tasks: entry?.tasksCompleted ?? 0,
      habits: entry?.habitsCompleted ?? 0,
    };
  });

  return (
    <GlassCard className="p-5">
      <h3 className="mb-4 text-sm font-semibold text-ink">This week</h3>
      <div className="h-56">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} barGap={4}>
            <CartesianGrid strokeDasharray="3 3" stroke={chartTheme.grid} vertical={false} />
            <XAxis dataKey="day" stroke={chartTheme.axis} fontSize={12} tickLine={false} axisLine={false} />
            <YAxis stroke={chartTheme.axis} fontSize={12} tickLine={false} axisLine={false} allowDecimals={false} />
            <Tooltip
              contentStyle={{ background: chartTheme.tooltipBg, border: `1px solid ${chartTheme.tooltipBorder}`, borderRadius: 8 }}
              labelStyle={{ color: chartTheme.tooltipText }}
            />
            <Bar dataKey="tasks" name="Tasks" fill="#7C5CFC" radius={[4, 4, 0, 0]} />
            <Bar dataKey="habits" name="Habits" fill="#22D3EE" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </GlassCard>
  );
}
