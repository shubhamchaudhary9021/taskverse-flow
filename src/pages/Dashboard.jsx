import { motion } from 'framer-motion';
import { ListChecks, Zap, Coins, Flame } from 'lucide-react';
import WelcomeCard from '../components/dashboard/WelcomeCard';
import QuickAddTask from '../components/dashboard/QuickAddTask';
import StatCard from '../components/dashboard/StatCard';
import TodaysTasks from '../components/dashboard/TodaysTasks';
import UpcomingDeadlines from '../components/dashboard/UpcomingDeadlines';
import TodaysHabits from '../components/dashboard/TodaysHabits';
import MiniCalendar from '../components/dashboard/MiniCalendar';
import WeeklyChart from '../components/dashboard/WeeklyChart';
import MonthlyChart from '../components/dashboard/MonthlyChart';
import ProductivityScore from '../components/dashboard/ProductivityScore';
import BestDayCard from '../components/dashboard/BestDayCard';
import { useGamification } from '../contexts/GamificationContext';

export default function Dashboard() {
  const { xp, coins, streak, todayStats } = useGamification();

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="mx-auto max-w-7xl space-y-6"
    >
      <WelcomeCard />
      <QuickAddTask />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard icon={ListChecks} label="Completed today" value={todayStats.tasksCompleted} accent="text-emerald" />
        <StatCard icon={Zap} label="Total XP" value={xp} accent="text-brand-cyan" />
        <StatCard icon={Coins} label="Coins" value={coins} accent="text-amber" />
        <StatCard icon={Flame} label="Day streak" value={streak} accent="text-amber" />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <TodaysTasks />
          <WeeklyChart />
          <MonthlyChart />
        </div>
        <div className="space-y-6">
          <ProductivityScore />
          <MiniCalendar />
          <TodaysHabits />
          <UpcomingDeadlines />
          <BestDayCard />
        </div>
      </div>
    </motion.div>
  );
}
