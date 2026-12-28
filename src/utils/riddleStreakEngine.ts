import {
  GradeAwardResult,
  RIDDLES_PER_WEEK,
  TOTAL_WEEKS,
} from '../data/riddleTypes';

export interface SolvedRiddleRecord {
  bookNumber: number;
  stars: 1 | 2 | 3;
  usedClue: boolean;
  attempts: number;
  solvedAt: string;
}

export interface CompletedWeekRecord {
  weekNumber: number;
  completedAt: string; // ISO timestamp
  completedDate: string; // YYYY-MM-DD local date
  grade: GradeAwardResult;
}

export interface RiddleStreakState {
  visitDates: string[]; // Sorted unique YYYY-MM-DD local dates
  solvedRiddles: Record<number, SolvedRiddleRecord>;
  completedWeeks: Record<number, CompletedWeekRecord>;
}

export interface StreakMetrics {
  currentStreak: number;
  longestStreak: number;
  totalVisitDays: number;
  visitedToday: boolean;
}

export interface WeekUnlockStatus {
  weekNumber: number;
  isCompleted: boolean;
  isUnlocked: boolean;
  isCurrentActive: boolean;
  solvedCount: number;
  totalCount: number;
  nextBookNumberInWeek: number | null;
  daysElapsed: number;
  streakBonusDays: number;
  daysRemaining: number;
  statusMessage: string;
}

const STORAGE_KEY = 'talent_farm_riddle_progress_v2';
const MS_PER_DAY = 24 * 60 * 60 * 1000;

export function getLocalDateKey(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function parseLocalDateKey(dateKey: string): Date {
  const [y, m, d] = dateKey.split('-').map(Number);
  return new Date(y, (m || 1) - 1, d || 1, 0, 0, 0, 0);
}

function addDaysToKey(dateKey: string, deltaDays: number): string {
  const dt = parseLocalDateKey(dateKey);
  dt.setDate(dt.getDate() + deltaDays);
  return getLocalDateKey(dt);
}

export function loadRiddleProgress(): RiddleStreakState {
  if (typeof window === 'undefined') {
    return { visitDates: [], solvedRiddles: {}, completedWeeks: {} };
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return { visitDates: [], solvedRiddles: {}, completedWeeks: {} };
    }
    const parsed = JSON.parse(raw) as Partial<RiddleStreakState>;
    return {
      visitDates: Array.isArray(parsed.visitDates) ? parsed.visitDates : [],
      solvedRiddles: parsed.solvedRiddles || {},
      completedWeeks: parsed.completedWeeks || {},
    };
  } catch {
    return { visitDates: [], solvedRiddles: {}, completedWeeks: {} };
  }
}

export function saveRiddleProgress(state: RiddleStreakState): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors
  }
}

export function recordDailyVisit(
  now: Date = new Date()
): RiddleStreakState {
  const state = loadRiddleProgress();
  const today = getLocalDateKey(now);
  if (state.visitDates.includes(today)) {
    return state;
  }
  const updatedDates = Array.from(new Set([...state.visitDates, today])).sort();
  const next: RiddleStreakState = {
    ...state,
    visitDates: updatedDates,
  };
  saveRiddleProgress(next);
  return next;
}

export function computeStreakMetrics(
  visitDates: string[],
  now: Date = new Date()
): StreakMetrics {
  const uniqueSorted = Array.from(new Set(visitDates)).sort();
  if (uniqueSorted.length === 0) {
    return {
      currentStreak: 0,
      longestStreak: 0,
      totalVisitDays: 0,
      visitedToday: false,
    };
  }

  const today = getLocalDateKey(now);
  const yesterday = addDaysToKey(today, -1);
  const visitedToday = uniqueSorted.includes(today);
  const dateSet = new Set(uniqueSorted);

  // Current streak: consecutive days ending today (or yesterday if not visited yet today)
  let currentStreak = 0;
  let cursor = visitedToday ? today : dateSet.has(yesterday) ? yesterday : '';
  while (cursor && dateSet.has(cursor)) {
    currentStreak += 1;
    cursor = addDaysToKey(cursor, -1);
  }

  // Longest streak across all recorded visitDates
  let longestStreak = 0;
  let running = 0;
  for (let i = 0; i < uniqueSorted.length; i++) {
    if (i === 0) {
      running = 1;
    } else {
      const expectedNext = addDaysToKey(uniqueSorted[i - 1], 1);
      running = uniqueSorted[i] === expectedNext ? running + 1 : 1;
    }
    if (running > longestStreak) {
      longestStreak = running;
    }
  }

  return {
    currentStreak,
    longestStreak,
    totalVisitDays: uniqueSorted.length,
    visitedToday,
  };
}

export function getNextSequentialBookNumber(
  state: RiddleStreakState
): number {
  const totalRiddles = TOTAL_WEEKS * RIDDLES_PER_WEEK;
  for (let n = 1; n <= totalRiddles; n++) {
    if (!state.solvedRiddles[n]) {
      return n;
    }
  }
  return totalRiddles;
}

export function getWeekUnlockStatus(
  weekNumber: number,
  state: RiddleStreakState,
  now: Date = new Date()
): WeekUnlockStatus {
  const start = (weekNumber - 1) * RIDDLES_PER_WEEK + 1;
  const end = weekNumber * RIDDLES_PER_WEEK;

  let solvedCount = 0;
  let nextBookNumberInWeek: number | null = null;
  for (let b = start; b <= end; b++) {
    if (state.solvedRiddles[b]) {
      solvedCount += 1;
    } else if (nextBookNumberInWeek === null) {
      nextBookNumberInWeek = b;
    }
  }

  const isCompleted = Boolean(state.completedWeeks[weekNumber]) || solvedCount === RIDDLES_PER_WEEK;
  const streak = computeStreakMetrics(state.visitDates, now);

  if (weekNumber === 1) {
    return {
      weekNumber,
      isCompleted,
      isUnlocked: true,
      isCurrentActive: !isCompleted,
      solvedCount,
      totalCount: RIDDLES_PER_WEEK,
      nextBookNumberInWeek,
      daysElapsed: 7,
      streakBonusDays: 0,
      daysRemaining: 0,
      statusMessage: isCompleted
        ? 'Week 1 complete!'
        : `Ready to play (${solvedCount} of ${RIDDLES_PER_WEEK} solved)`,
    };
  }

  const prevWeek = state.completedWeeks[weekNumber - 1];
  if (!prevWeek) {
    return {
      weekNumber,
      isCompleted: false,
      isUnlocked: false,
      isCurrentActive: false,
      solvedCount,
      totalCount: RIDDLES_PER_WEEK,
      nextBookNumberInWeek: start,
      daysElapsed: 0,
      streakBonusDays: 0,
      daysRemaining: 7,
      statusMessage: `Finish Week ${weekNumber - 1} first to start this week's countdown.`,
    };
  }

  const completedDay = parseLocalDateKey(prevWeek.completedDate);
  const todayMidnight = parseLocalDateKey(getLocalDateKey(now));
  const daysElapsed = Math.max(
    0,
    Math.floor((todayMidnight.getTime() - completedDay.getTime()) / MS_PER_DAY)
  );

  // Weekly cadence + Visitation Streak rule:
  // - Must be at least 1 new day after finishing the previous week (daysElapsed >= 1)
  // - Standard cooldown is 7 days (1 week), reduced by consecutive daily visitation streak
  const streakBonusDays =
    daysElapsed >= 1 ? Math.min(5, Math.max(0, streak.currentStreak - 1)) : 0;
  const effectiveDays = daysElapsed + streakBonusDays;
  const isUnlocked = daysElapsed >= 7 || (daysElapsed >= 1 && effectiveDays >= 7);
  const daysRemaining = isUnlocked ? 0 : Math.max(1, 7 - effectiveDays);

  let statusMessage = '';
  if (isCompleted) {
    statusMessage = `Completed · Grade ${prevWeek.grade.letterGrade}`;
  } else if (isUnlocked) {
    statusMessage =
      daysElapsed < 7
        ? `Unlocked early by your ${streak.currentStreak}-day visitation streak!`
        : 'New weekly riddles unlocked!';
  } else if (daysElapsed === 0) {
    statusMessage = `Week ${weekNumber - 1} finished today! Come back tomorrow to grow your streak (or wait 7 days).`;
  } else {
    statusMessage = `Unlocks in ${daysRemaining} ${
      daysRemaining === 1 ? 'day' : 'days'
    } · Daily visits speed this up!`;
  }

  const prevRecord = state.completedWeeks[weekNumber];
  if (isCompleted && prevRecord) {
    statusMessage = `Completed · Grade ${prevRecord.grade.letterGrade}`;
  }

  return {
    weekNumber,
    isCompleted,
    isUnlocked,
    isCurrentActive: isUnlocked && !isCompleted,
    solvedCount,
    totalCount: RIDDLES_PER_WEEK,
    nextBookNumberInWeek,
    daysElapsed,
    streakBonusDays,
    daysRemaining,
    statusMessage,
  };
}

export function getActivePlayableWeek(
  state: RiddleStreakState,
  now: Date = new Date()
): number {
  for (let w = 1; w <= TOTAL_WEEKS; w++) {
    const status = getWeekUnlockStatus(w, state, now);
    if (!status.isCompleted) {
      return w;
    }
  }
  return TOTAL_WEEKS;
}
