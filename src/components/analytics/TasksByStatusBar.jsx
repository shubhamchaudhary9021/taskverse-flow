import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Cell } from 'recharts';
import GlassCard from '../ui/GlassCard';
import { useTasks } from '../../contexts/TasksContext';
import { useChartTheme } from '../../hooks/useChartTheme';

const STATUS_COLORS = { todo: '#9AA0C3', 'in-progress': '#22D3EE', done: '#34D399' };
const STATUS_LABELS = { todo: 'To do', 'in-progress': 'In progress', done: 'Done' };

export default function TasksByStatusBar() {
  const { tasks } = useTasks();
  const chartTheme = useChartTheme();

   const taskStatus = ['todo', 'in-progress', 'done'];
  
  const data = taskStatus.map((status)=> { 
    const count = tasks.filter((t) => t.status === status).length; // Count tasks for each status


    return {
      status: STATUS_LABELS[status],// Display status label
      key: status, // Store original status key
      count: count,
    };
  });

  return (
    <GlassCard className="p-5">
      <h3 className="mb-4 text-sm font-semibold text-ink">Tasks by status</h3>
      <div className="h-56">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke={chartTheme.grid} vertical={false} />
            <XAxis dataKey="status" stroke={chartTheme.axis} fontSize={12} tickLine={false} axisLine={false} />
            <YAxis stroke={chartTheme.axis} fontSize={12} tickLine={false} axisLine={false} allowDecimals={false} />
            <Tooltip
              contentStyle={{ background: chartTheme.tooltipBg, border: `1px solid ${chartTheme.tooltipBorder}`, borderRadius: 8 }}
              labelStyle={{ color: chartTheme.tooltipText }}
            />
            <Bar dataKey="count" radius={[4, 4, 0, 0]}>
              {data.map((entry) => (
                <Cell key={entry.key} fill={STATUS_COLORS[entry.key]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </GlassCard>
  );
}
