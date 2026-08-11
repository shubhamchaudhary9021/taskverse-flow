import {
  format,
  isSameDay,
  isToday,
  isPast,
  parseISO,
  subDays,
  differenceInCalendarDays,
  startOfWeek,
  addDays,
} from 'date-fns';

/** Today's date as an ISO date string (YYYY-MM-DD), used as the canonical stored format. */
export function todayISO() {
  return format(new Date(), 'yyyy-MM-dd');
}

export function toISODate(date) {
  return format(date, 'yyyy-MM-dd');
}

export function isOverdue(dueDateISO) {
  if (!dueDateISO) return false;
  const due = parseISO(dueDateISO);
  return isPast(due) && !isToday(due);
}

export function isDueToday(dueDateISO) {
  if (!dueDateISO) return false;
  return isSameDay(parseISO(dueDateISO), new Date());
}

/** Last N days as ISO date strings, oldest first -- used for heatmaps and weekly charts. */
export function lastNDays(n) {
  const days = [];
  for (let i = n - 1; i >= 0; i -= 1) {
    days.push(toISODate(subDays(new Date(), i)));
  }
  return days;
}

/** The 7 days of the current week (Mon-Sun), used by the weekly chart. */
export function currentWeekDays() {
  const start = startOfWeek(new Date(), { weekStartsOn: 1 });
  return Array.from({ length: 7 }, (_, i) => toISODate(addDays(start, i)));
}

export function dayLabel(iso) {
  return format(parseISO(iso), 'EEE');
}

export function friendlyDate(iso) {
  return format(parseISO(iso), 'MMM d, yyyy');
}

/**
 * Given a sorted (ascending) list of ISO date strings on which "something happened"
 * (a task completed, a habit checked off), compute the current consecutive-day streak
 * ending today or yesterday (a streak isn't broken until a full day is skipped).
 */
export function computeStreak(datesISO) {
  if (!datesISO || datesISO.length === 0) return 0;
  const uniqueSorted = Array.from(new Set(datesISO)).sort();
  const mostRecent = parseISO(uniqueSorted[uniqueSorted.length - 1]);
  const gapFromToday = differenceInCalendarDays(new Date(), mostRecent);
  if (gapFromToday > 1) return 0; // streak already broken

  let streak = 1;
  for (let i = uniqueSorted.length - 1; i > 0; i -= 1) {
    const current = parseISO(uniqueSorted[i]);
    const prev = parseISO(uniqueSorted[i - 1]);
    if (differenceInCalendarDays(current, prev) === 1) {
      streak += 1;
    } else {
      break;
    }
  }
  return streak;
}
