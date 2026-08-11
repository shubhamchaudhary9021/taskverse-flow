import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import GlassCard from '../ui/GlassCard';
import { useTasks } from '../../contexts/TasksContext';
import { useChartTheme } from '../../hooks/useChartTheme';

const COLORS = { low: '#9AA0C3', medium: '#F5A623', high: '#F87171' };

export default function TasksByPriorityPie() {
  const { tasks } = useTasks();
  const chartTheme = useChartTheme();

  const priorities = ['low', 'medium', 'hight'];

  // Create data for each priority
  const data = priorities.map((priority) => {
    const count = tasks.filter((task) => {
      return task.priority === priority;
    }).length

    return {
      name: priority,
      value: count,
    }
  })

  return (
    <GlassCard className="p-5">
      <h3 className="mb-4 text-sm font-semibold text-ink">Tasks by priority</h3>
      <div className="h-56">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={data} dataKey="value" nameKey="name" innerRadius={45} outerRadius={75} paddingAngle={3}>
              {data.map((entry) => (
                <Cell key={entry.name} fill={COLORS[entry.name]} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{ background: chartTheme.tooltipBg, border: `1px solid ${chartTheme.tooltipBorder}`, borderRadius: 8 }}
              labelStyle={{ color: chartTheme.tooltipText }}
            />
            <Legend wrapperStyle={{ fontSize: 12, color: chartTheme.axis }} />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </GlassCard>
  );
}
