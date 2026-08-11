import { createContext, useContext, useMemo, useState, useEffect, useCallback } from 'react';
import toast from 'react-hot-toast';
import { storageService, STORAGE_KEYS } from '../services/storageService';
import { generateId } from '../utils/id';
import { buildSeedTasks } from '../data/seedData';
import { useGamification } from './GamificationContext';

const TasksContext = createContext(null);

const PRIORITY_REWARDS = {
  low: { xp: 5, coins: 2 },
  medium: { xp: 10, coins: 5 },
  high: { xp: 20, coins: 10 },
};

export function TasksProvider({ children }) {
  const [tasks, setTasks] = useState(() => storageService.get(STORAGE_KEYS.TASKS, null) ?? buildSeedTasks());
  const { recordCompletion } = useGamification();

  useEffect(() => {
    storageService.set(STORAGE_KEYS.TASKS, tasks);
  }, [tasks]);

  const addTask = useCallback((input) => {
    const task = {
      id: generateId('task'),
      title: input.title.trim(),
      description: input.description?.trim() ?? '',
      priority: input.priority ?? 'medium',
      tags: input.tags ?? [],
      dueDate: input.dueDate ?? null,
      status: 'todo',
      completed: false,
      completedAt: null,
      archived: false,
      createdAt: new Date().toISOString(),
    };
    setTasks((prev) => [task, ...prev]);
    toast.success(`Added "${task.title}"`);
    return task;
  }, []);

  const addTasksBulk = useCallback((inputs) => {
    const created = inputs.map((input) => ({
      id: generateId('task'),
      title: input.title.trim(),
      description: input.description?.trim() ?? '',
      priority: input.priority ?? 'medium',
      tags: input.tags ?? [],
      dueDate: input.dueDate ?? null,
      status: 'todo',
      completed: false,
      completedAt: null,
      archived: false,
      createdAt: new Date().toISOString(),
    }));
    setTasks((prev) => [...created, ...prev]);
    toast.success(`Added ${created.length} tasks to your board`);
    return created;
  }, []);

  const updateTask = useCallback((id, patch) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, ...patch } : t)));
  }, []);

  const deleteTask = useCallback((id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
    toast('Task deleted', { icon: '🗑️' });
  }, []);
  const deleteTasksBulk = useCallback((ids) => {
  const idSet = new Set(ids);
  setTasks((prev) => prev.filter((t) => !idSet.has(t.id)));
  toast(`${ids.length} tasks cleared`, { icon: '🗑️' });
  }, []);

  const archiveTask = useCallback((id) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, archived: true } : t)));
    toast('Task archived', { icon: '📦' });
  }, []);

  const restoreTask = useCallback((id) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, archived: false } : t)));
    toast.success('Task restored');
  }, []);

  const duplicateTask = useCallback((id) => {
    setTasks((prev) => {
      const original = prev.find((t) => t.id === id);
      if (!original) return prev;
      const copy = {
        ...original,
        id: generateId('task'),
        title: `${original.title} (copy)`,
        completed: false,
        completedAt: null,
        status: 'todo',
        createdAt: new Date().toISOString(),
      };
      return [copy, ...prev];
    });
    toast.success('Task duplicated');
  }, []);

  /** Used by the Kanban board's drag-and-drop -- keeps `status` and `completed` in sync and still awards XP on the first move into "done". */
  const moveTask = useCallback(
    (id, newStatus) => {
      let justCompleted = false;
      let rewardedTask = null;
      setTasks((prev) =>
        prev.map((t) => {
          if (t.id !== id) return t;
          const nowCompleted = newStatus === 'done';
          if (nowCompleted && !t.completed) {
            justCompleted = true;
            rewardedTask = t;
          }
          return {
            ...t,
            status: newStatus,
            completed: nowCompleted,
            completedAt: nowCompleted ? t.completedAt ?? new Date().toISOString() : null,
          };
        })
      );
      if (justCompleted && rewardedTask) {
        const reward = PRIORITY_REWARDS[rewardedTask.priority] ?? PRIORITY_REWARDS.medium;
        recordCompletion({ type: 'task', xp: reward.xp, coins: reward.coins });
        toast.success(`+${reward.xp} XP, +${reward.coins} coins`);
      }
    },
    [recordCompletion]
  );

  const setStatus = useCallback((id, status) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, status, completed: status === 'done' ? t.completed : t.completed } : t))
    );
  }, []);

  /** Toggling completion is where gamification rewards are earned -- only on the 0->1 transition. */
  const toggleComplete = useCallback(
    (id) => {
      let justCompleted = false;
      let rewardedTask = null;
      setTasks((prev) =>
        prev.map((t) => {
          if (t.id !== id) return t;
          const nowCompleted = !t.completed;
          if (nowCompleted) {
            justCompleted = true;
            rewardedTask = t;
          }
          return {
            ...t,
            completed: nowCompleted,
            completedAt: nowCompleted ? new Date().toISOString() : null,
            status: nowCompleted ? 'done' : 'todo',
          };
        })
      );
      if (justCompleted && rewardedTask) {
        const reward = PRIORITY_REWARDS[rewardedTask.priority] ?? PRIORITY_REWARDS.medium;
        recordCompletion({ type: 'task', xp: reward.xp, coins: reward.coins });
        toast.success(`+${reward.xp} XP, +${reward.coins} coins`);
      }
    },
    [recordCompletion]
  );

  const activeTasks = useMemo(() => tasks.filter((t) => !t.archived), [tasks]);
  const archivedTasks = useMemo(() => tasks.filter((t) => t.archived), [tasks]);

  const value = useMemo(
    () => ({
      tasks: activeTasks,
      archivedTasks,
      addTask,
      addTasksBulk,
      updateTask,
      deleteTask,
      archiveTask,
      restoreTask,
      duplicateTask,
      setStatus,
      moveTask,
      toggleComplete,
    }),
    [
      activeTasks,
      archivedTasks,
      addTask,
      addTasksBulk,
      updateTask,
      deleteTask,
      archiveTask,
      restoreTask,
      duplicateTask,
      setStatus,
      moveTask,
      toggleComplete,
    ]
  );

  return <TasksContext.Provider value={value}>{children}</TasksContext.Provider>;
}

export function useTasks() {
  const ctx = useContext(TasksContext);
  if (!ctx) throw new Error('useTasks must be used within a TasksProvider');
  return ctx;
}
