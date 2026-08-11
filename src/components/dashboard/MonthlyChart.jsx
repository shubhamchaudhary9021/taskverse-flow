import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { format, parseISO } from 'date-fns';
import GlassCard from '../ui/GlassCard';
import { useGamification } from '../../contexts/GamificationContext';
import { useChartTheme } from '../../hooks/useChartTheme';
import { lastNDays } from '../../utils/date';

export default function MonthlyChart() {
  const { history } = useGamification();
  const chartTheme = useChartTheme();

  const data = lastNDays(30).map((iso) => ({
    date: format(parseISO(iso), 'MMM d'),
    xp: history[iso]?.xpEarned ?? 0,
  }));

  return (
    <GlassCard className="p-5">
      <h3 className="mb-4 text-sm font-semibold text-ink">XP -- last 30 days</h3>
      <div className="h-56">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="xpGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#22D3EE" stopOpacity={0.4} />
                <stop offset="100%" stopColor="#22D3EE" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke={chartTheme.grid} vertical={false} />
            <XAxis dataKey="date" stroke={chartTheme.axis} fontSize={10} tickLine={false} axisLine={false} interval={4} />
            <YAxis stroke={chartTheme.axis} fontSize={12} tickLine={false} axisLine={false} allowDecimals={false} />
            <Tooltip
              contentStyle={{ background: chartTheme.tooltipBg, border: `1px solid ${chartTheme.tooltipBorder}`, borderRadius: 8 }}
              labelStyle={{ color: chartTheme.tooltipText }}
            />
            <Area type="monotone" dataKey="xp" stroke="#22D3EE" fill="url(#xpGradient)" strokeWidth={2} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </GlassCard>
  );
}
