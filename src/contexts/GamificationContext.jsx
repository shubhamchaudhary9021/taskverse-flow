import { createContext, useContext, useMemo, useState, useCallback, useEffect } from 'react';
import toast from 'react-hot-toast';
import { storageService, STORAGE_KEYS } from '../services/storageService';
import { todayISO, computeStreak } from '../utils/date';

const GamificationContext = createContext(null);

const XP_PER_LEVEL = 100;

const ACHIEVEMENT_DEFS = [
  { id: 'first-task', title: 'First Blood', description: 'Complete your first task.', icon: '🎯', check: (s) => s.tasksCompletedTotal >= 1 },
  { id: 'ten-tasks', title: 'Getting Things Done', description: 'Complete 10 tasks.', icon: '✅', check: (s) => s.tasksCompletedTotal >= 10 },
  { id: 'fifty-tasks', title: 'Task Machine', description: 'Complete 50 tasks.', icon: '⚙️', check: (s) => s.tasksCompletedTotal >= 50 },
  { id: 'first-habit', title: 'Habit Forming', description: 'Complete a habit for the first time.', icon: '🌱', check: (s) => s.habitsCompletedTotal >= 1 },
  { id: 'streak-3', title: 'On a Roll', description: 'Reach a 3-day streak.', icon: '🔥', check: (s) => s.streak >= 3 },
  { id: 'streak-7', title: 'Week Warrior', description: 'Reach a 7-day streak.', icon: '🔥', check: (s) => s.streak >= 7 },
  { id: 'streak-30', title: 'Unstoppable', description: 'Reach a 30-day streak.', icon: '🏆', check: (s) => s.streak >= 30 },
  { id: 'level-5', title: 'Rising Star', description: 'Reach level 5.', icon: '⭐', check: (s) => s.level >= 5 },
  { id: 'level-10', title: 'Veteran', description: 'Reach level 10.', icon: '🌟', check: (s) => s.level >= 10 },
  { id: 'coins-500', title: 'Coin Collector', description: 'Earn 500 coins total.', icon: '🪙', check: (s) => s.coinsEarnedTotal >= 500 },
];

const DEFAULT_STATE = {
  xp: 0,
  coins: 0,
  tasksCompletedTotal: 0,
  habitsCompletedTotal: 0,
  coinsEarnedTotal: 0,
  activeDates: [], // ISO dates on which the user completed at least one task/habit
  history: {}, // { [ISODate]: { xpEarned, coinsEarned, tasksCompleted, habitsCompleted } }
  unlockedAchievements: [], // achievement ids
};

function todayEntry(history) {
  return history[todayISO()] ?? { xpEarned: 0, coinsEarned: 0, tasksCompleted: 0, habitsCompleted: 0 };
}

export function GamificationProvider({ children }) {
  const [state, setState] = useState(() => storageService.get(STORAGE_KEYS.GAMIFICATION, DEFAULT_STATE));

  useEffect(() => {
    storageService.set(STORAGE_KEYS.GAMIFICATION, state);
  }, [state]);

  const streak = useMemo(() => computeStreak(state.activeDates), [state.activeDates]);
  const level = useMemo(() => Math.floor(state.xp / XP_PER_LEVEL) + 1, [state.xp]);
  const xpIntoLevel = state.xp % XP_PER_LEVEL;

  const bestDay = useMemo(() => {
    const entries = Object.entries(state.history);
    if (entries.length === 0) return null;
    const [date, stats] = entries.reduce((best, entry) =>
      entry[1].xpEarned > best[1].xpEarned ? entry : best
    );
    return { date, ...stats };
  }, [state.history]);

  const checkAchievements = useCallback((nextState) => {
    const unlockedNow = [];
    ACHIEVEMENT_DEFS.forEach((def) => {
      if (!nextState.unlockedAchievements.includes(def.id) && def.check({ ...nextState, level: Math.floor(nextState.xp / XP_PER_LEVEL) + 1, streak: computeStreak(nextState.activeDates) })) {
        unlockedNow.push(def.id);
      }
    });
    if (unlockedNow.length > 0) {
      nextState.unlockedAchievements = [...nextState.unlockedAchievements, ...unlockedNow];
      unlockedNow.forEach((id) => {
        const def = ACHIEVEMENT_DEFS.find((d) => d.id === id);
        toast.success(`${def.icon} Achievement unlocked: ${def.title}`);
      });
    }
    return nextState;
  }, []);

  /** Called whenever a task or habit is completed. Awards XP + coins, updates daily history, checks achievements. */
  const recordCompletion = useCallback(
    ({ type, xp: xpAmount, coins: coinsAmount }) => {
      setState((prev) => {
        const today = todayISO();
        const prevEntry = todayEntry(prev.history);
        const nextEntry = {
          xpEarned: prevEntry.xpEarned + xpAmount,
          coinsEarned: prevEntry.coinsEarned + coinsAmount,
          tasksCompleted: prevEntry.tasksCompleted + (type === 'task' ? 1 : 0),
          habitsCompleted: prevEntry.habitsCompleted + (type === 'habit' ? 1 : 0),
        };
        let next = {
          ...prev,
          xp: prev.xp + xpAmount,
          coins: prev.coins + coinsAmount,
          coinsEarnedTotal: prev.coinsEarnedTotal + coinsAmount,
          tasksCompletedTotal: prev.tasksCompletedTotal + (type === 'task' ? 1 : 0),
          habitsCompletedTotal: prev.habitsCompletedTotal + (type === 'habit' ? 1 : 0),
          activeDates: prev.activeDates.includes(today) ? prev.activeDates : [...prev.activeDates, today],
          history: { ...prev.history, [today]: nextEntry },
        };
        next = checkAchievements(next);
        return next;
      });
    },
    [checkAchievements]
  );

  const spendCoins = useCallback((amount) => {
    let ok = false;
    setState((prev) => {
      if (prev.coins < amount) return prev;
      ok = true;
      return { ...prev, coins: prev.coins - amount };
    });
    return ok;
  }, []);

  const value = useMemo(
    () => ({
      xp: state.xp,
      coins: state.coins,
      level,
      xpIntoLevel,
      xpForNextLevel: XP_PER_LEVEL,
      streak,
      bestDay,
      todayStats: todayEntry(state.history),
      history: state.history,
      achievements: ACHIEVEMENT_DEFS.map((def) => ({
        ...def,
        unlocked: state.unlockedAchievements.includes(def.id),
      })),
      recordCompletion,
      spendCoins,
    }),
    [state, level, xpIntoLevel, streak, bestDay, recordCompletion, spendCoins]
  );

  return <GamificationContext.Provider value={value}>{children}</GamificationContext.Provider>;
}

export function useGamification() {
  const ctx = useContext(GamificationContext);
  if (!ctx) throw new Error('useGamification must be used within a GamificationProvider');
  return ctx;
}
