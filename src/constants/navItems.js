import {
  LayoutDashboard,
  ListChecks,
  KanbanSquare,
  CalendarDays,
  Flame,
  BarChart3,
  Bot,
  Trophy,
  Gift,
} from 'lucide-react';
import { ROUTES } from './routes';

export const NAV_ITEMS = [
  { to: ROUTES.DASHBOARD, label: 'Dashboard', icon: LayoutDashboard },
  { to: ROUTES.TASKS, label: 'Tasks', icon: ListChecks },
  { to: ROUTES.KANBAN, label: 'Kanban', icon: KanbanSquare },
  { to: ROUTES.CALENDAR, label: 'Calendar', icon: CalendarDays },
  { to: ROUTES.HABITS, label: 'Habits', icon: Flame },
  { to: ROUTES.ANALYTICS, label: 'Analytics', icon: BarChart3 },
  { to: ROUTES.AI_ASSISTANT, label: 'AI Assistant', icon: Bot },
  { to: ROUTES.ACHIEVEMENTS, label: 'Achievements', icon: Trophy },
  { to: ROUTES.REWARDS, label: 'Rewards', icon: Gift }
];
