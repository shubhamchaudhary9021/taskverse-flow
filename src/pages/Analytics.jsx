import { motion } from 'framer-motion';
import WeeklyChart from '../components/dashboard/WeeklyChart';
import MonthlyChart from '../components/dashboard/MonthlyChart';
import TasksByPriorityPie from '../components/analytics/TasksByPriorityPie';
import TasksByStatusBar from '../components/analytics/TasksByStatusBar';
import HabitTrendLine from '../components/analytics/HabitTrendLine';

export default function Analytics() {
  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mx-auto max-w-6xl space-y-6">
      <div>
        <h1 className="font-display text-2xl font-semibold text-ink">Analytics</h1>
        <p className="text-sm text-ink-dim">All charts read live from your tasks, habits, and XP history.</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <WeeklyChart />
        <MonthlyChart />
        <TasksByPriorityPie />
        <TasksByStatusBar />
        <HabitTrendLine />
      </div>
    </motion.div>
  );
}
