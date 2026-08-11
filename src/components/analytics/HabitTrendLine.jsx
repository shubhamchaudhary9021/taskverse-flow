import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { format, parseISO } from 'date-fns';
import GlassCard from '../ui/GlassCard';
import { useHabits } from '../../contexts/HabitsContext';
import { useChartTheme } from '../../hooks/useChartTheme';
import { lastNDays } from '../../utils/date';

export default function HabitTrendLine() {
  const { habits } = useHabits();
  const chartTheme = useChartTheme();

  const data = lastNDays(14).map((iso) => {
    const total = habits.length;
    const done = habits.filter((h) => h.completions.includes(iso)).length; // Count habits completed on this date iso means day
    
    // Return date and completion percentage
    return {
      date: format(parseISO(iso), 'MMM d'),
      rate: total > 0 ? Math.round((done / total) * 100) : 0,
    };
  });

  return (
    <GlassCard className="p-5">
      <h3 className="mb-4 text-sm font-semibold text-ink">Habit consistency -- last 14 days</h3>
      <div className="h-56">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke={chartTheme.grid} vertical={false} /> // Background grid
            <XAxis dataKey="date" stroke={chartTheme.axis} fontSize={11} tickLine={false} axisLine={false} />
            <YAxis stroke={chartTheme.axis} fontSize={12} tickLine={false} axisLine={false} unit="%" domain={[0, 100]} />
            <Tooltip // Show data on hover
              contentStyle={{ background: chartTheme.tooltipBg, border: `1px solid ${chartTheme.tooltipBorder}`, borderRadius: 8 }}
              labelStyle={{ color: chartTheme.tooltipText }}
            />
            <Line type="monotone" dataKey="rate" stroke="#34D399" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer> / Responsive chart container
      </div>
    </GlassCard>
  );
}
