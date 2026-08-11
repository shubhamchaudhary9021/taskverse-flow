/**
 * Weighted productivity score (0-100) blending today's task completion,
 * today's habit completion, current streak, and a penalty for overdue tasks.
 * Weights are deliberately simple and transparent rather than a black box.
 */
export function computeProductivityScore({ tasksToday, tasksTodayDone, habitCompletionRate, streak, overdueCount }) {
  const taskRate = tasksToday > 0 ? tasksTodayDone / tasksToday : tasksTodayDone > 0 ? 1 : 0.5;
  const streakFactor = Math.min(streak / 14, 1); // caps out at a 14-day streak
  const overduePenalty = Math.min(overdueCount * 8, 40);

  const raw =
    taskRate * 45 + // 45%: did you finish what was due today
    (habitCompletionRate / 100) * 30 + // 30%: habit consistency today
    streakFactor * 25; // 25%: momentum

  return Math.max(0, Math.min(100, Math.round(raw - overduePenalty)));
}

export function motivationalQuoteForToday() {
  const quotes = [
    "Small daily improvements lead to staggering long-term results.",
    "Discipline is choosing between what you want now and what you want most.",
    "You don't have to see the whole staircase, just take the first step.",
    "Progress, not perfection.",
    "The secret of getting ahead is getting started.",
    "Done is better than perfect.",
    "Motivation gets you started. Habit keeps you going.",
    "Focus on being productive instead of busy.",
  ];
  const dayOfYear = Math.floor(
    (Date.now() - new Date(new Date().getFullYear(), 0, 0)) / (1000 * 60 * 60 * 24)
  );
  return quotes[dayOfYear % quotes.length];
}
