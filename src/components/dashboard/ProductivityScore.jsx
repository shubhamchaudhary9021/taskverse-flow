import { useMemo } from 'react';
import { RadialBarChart, RadialBar, PolarAngleAxis } from 'recharts';
import GlassCard from '../ui/GlassCard';
import { useTasks } from '../../contexts/TasksContext';
import { useHabits } from '../../contexts/HabitsContext';
import { useGamification } from '../../contexts/GamificationContext';
import { useChartTheme } from '../../hooks/useChartTheme';
import { computeProductivityScore } from '../../utils/productivity';
import { isDueToday, isOverdue } from '../../utils/date';

export default function ProductivityScore() {
  const { tasks } = useTasks();
  const { todayCompletionRate } = useHabits();
  const { streak } = useGamification();
  const chartTheme = useChartTheme();
// Calculate productivity score
  const score = useMemo(() => {
    const dueToday = tasks.filter((t) => isDueToday(t.dueDate));
    const overdue = tasks.filter((t) => !t.completed && isOverdue(t.dueDate));
    return computeProductivityScore({
      tasksToday: dueToday.length,
      tasksTodayDone: dueToday.filter((t) => t.completed).length,
      habitCompletionRate: todayCompletionRate,
      streak,
      overdueCount: overdue.length,
    });
  }, [tasks, todayCompletionRate, streak]);

  const data = [{ name: 'score', value: score, fill: '#7C5CFC' }];

  return (
    <GlassCard className="flex flex-col items-center p-5">
      <h3 className="mb-2 self-start text-sm font-semibold text-ink">Productivity score</h3>
      <div className="relative h-40 w-40">
        <RadialBarChart
          width={160}
          height={160}
          innerRadius="70%"
          outerRadius="100%"
          data={data}
          startAngle={90}
          endAngle={-270}
        >
          <PolarAngleAxis type="number" domain={[0, 100]} angleAxisId={0} tick={false} />
          <RadialBar dataKey="value" cornerRadius={12} background={{ fill: chartTheme.track }} />
        </RadialBarChart>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-mono text-3xl font-semibold text-ink">{score}</span>
          <span className="text-xs text-ink-dim">/ 100</span>
        </div>
      </div>
      <p className="mt-3 text-center text-xs text-ink-dim">
        Blends today's tasks, habits, and your current streak.
      </p>
    </GlassCard>
  );
}
