import { createContext, useContext, useMemo, useState, useEffect, useCallback } from 'react';
import toast from 'react-hot-toast';
import { storageService, STORAGE_KEYS } from '../services/storageService';
import { generateId } from '../utils/id';
import { buildSeedHabits } from '../data/seedData';
import { todayISO, computeStreak } from '../utils/date';
import { useGamification } from './GamificationContext';

const HabitsContext = createContext(null);

const HABIT_XP = 8;
const HABIT_COINS = 4;

export function HabitsProvider({ children }) {
  const [habits, setHabits] = useState(() => storageService.get(STORAGE_KEYS.HABITS, null) ?? buildSeedHabits());
  const { recordCompletion } = useGamification();

  useEffect(() => {
    storageService.set(STORAGE_KEYS.HABITS, habits);
  }, [habits]);

  const addHabit = useCallback((input) => {
    const habit = {
      id: generateId('habit'),
      title: input.title.trim(),
      frequency: input.frequency ?? 'daily',
      color: input.color ?? '#7C5CFC',
      createdAt: new Date().toISOString(),
      completions: [],
    };
    setHabits((prev) => [habit, ...prev]);
    toast.success(`Added habit "${habit.title}"`);
    return habit;
  }, []);

  const deleteHabit = useCallback((id) => {
    setHabits((prev) => prev.filter((h) => h.id !== id));
    toast('Habit removed', { icon: '🗑️' });
  }, []);

  const updateHabit = useCallback((id, patch) => {
    setHabits((prev) => prev.map((h) => (h.id === id ? { ...h, ...patch } : h)));
  }, []);

  /** Toggle today's completion for a habit. Awards XP/coins only when marking done, not un-done. */
  const toggleToday = useCallback(
    (id) => {
      const today = todayISO();
      let justCompleted = false;
      setHabits((prev) =>
        prev.map((h) => {
          if (h.id !== id) return h;
          const already = h.completions.includes(today);
          justCompleted = !already;
          return {
            ...h,
            completions: already
              ? h.completions.filter((d) => d !== today)
              : [...h.completions, today],
          };
        })
      );
      if (justCompleted) {
        recordCompletion({ type: 'habit', xp: HABIT_XP, coins: HABIT_COINS });
        toast.success(`+${HABIT_XP} XP, +${HABIT_COINS} coins`);
      }
    },
    [recordCompletion]
  );

  const habitsWithStreaks = useMemo(
    () => habits.map((h) => ({ ...h, streak: computeStreak(h.completions), doneToday: h.completions.includes(todayISO()) })),
    [habits]
  );

  const todayCompletionRate = useMemo(() => {
    if (habits.length === 0) return 0;
    const doneCount = habitsWithStreaks.filter((h) => h.doneToday).length;
    return Math.round((doneCount / habits.length) * 100);
  }, [habits, habitsWithStreaks]);

  const value = useMemo(
    () => ({
      habits: habitsWithStreaks,
      todayCompletionRate,
      addHabit,
      deleteHabit,
      updateHabit,
      toggleToday,
    }),
    [habitsWithStreaks, todayCompletionRate, addHabit, deleteHabit, updateHabit, toggleToday]
  );

  return <HabitsContext.Provider value={value}>{children}</HabitsContext.Provider>;
}

export function useHabits() {
  const ctx = useContext(HabitsContext);
  if (!ctx) throw new Error('useHabits must be used within a HabitsProvider');
  return ctx;
}
