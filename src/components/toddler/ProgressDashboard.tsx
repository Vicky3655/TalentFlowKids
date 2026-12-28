import React from 'react';
import {
  ArrowLeft,
  Award,
  BookOpen,
  Check,
  Flame,
  HelpCircle,
  Play,
  Sprout,
  Star,
} from 'lucide-react';
import { ALPHABET_TRACE_ITEMS } from '../../data/alphabetTraceData';
import { NURSERY_RHYMES_BOOK } from '../../data/nurseryRhymesBook';
import { RIDDLE_WEEKS, TOTAL_WEEKS, RIDDLES_PER_WEEK } from '../../data/riddleTypes';
import {
  loadLearningStats,
  loadTracedLettersList,
} from '../../utils/familySession';
import {
  computeStreakMetrics,
  getActivePlayableWeek,
  getWeekUnlockStatus,
  loadRiddleProgress,
} from '../../utils/riddleStreakEngine';
import { MeadowPlantIcon } from './BotanicalIllustrations';

export type ProgressTargetActivity = 'home' | 'rhymes' | 'watch' | 'trace' | 'counting' | 'explore';

interface ProgressDashboardProps {
  childName: string;
  gardenSeeds: number;
  dailyLimitMinutes: number;
  onNavigateActivity: (target: ProgressTargetActivity) => void;
}

const TOTAL_RIDDLES = TOTAL_WEEKS * RIDDLES_PER_WEEK; // 288
const TOTAL_COUNTING_SHEETS = 4;
const TOTAL_WATCH_SCENES = 5;

export const ProgressDashboard: React.FC<ProgressDashboardProps> = ({
  childName,
  gardenSeeds,
  dailyLimitMinutes,
  onNavigateActivity,
}) => {
  const tracedLetters = loadTracedLettersList();
  const learningStats = loadLearningStats();
  const riddleState = loadRiddleProgress();
  const streak = computeStreakMetrics(riddleState.visitDates);
  const activeWeek = getActivePlayableWeek(riddleState);
  const activeWeekStatus = getWeekUnlockStatus(activeWeek, riddleState);

  const solvedRiddleList = Object.values(riddleState.solvedRiddles);
  const totalRiddlesSolved = solvedRiddleList.length;
  const totalRiddleStars = solvedRiddleList.reduce((sum, item) => sum + item.stars, 0);
  const completedWeeks = Object.values(riddleState.completedWeeks).sort(
    (a, b) => a.weekNumber - b.weekNumber
  );

  const totalRhymeCards = NURSERY_RHYMES_BOOK.length;
  const exploredRhymesCount = learningStats.exploredRhymes.length;
  const countingSheetsCount = learningStats.completedCountingSheets.length;
  const watchScenesCount = learningStats.completedWatchScenes.length;

  const overallPercent = Math.round(
    ((tracedLetters.length / ALPHABET_TRACE_ITEMS.length) * 0.25 +
      (totalRiddlesSolved / TOTAL_RIDDLES) * 0.25 +
      (exploredRhymesCount / totalRhymeCards) * 0.2 +
      (countingSheetsCount / TOTAL_COUNTING_SHEETS) * 0.15 +
      (watchScenesCount / TOTAL_WATCH_SCENES) * 0.15) *
      100
  );

  return (
    <div className="space-y-5">
      {/* Top Progress Summary Hero */}
      <section className="rounded-[24px] border-2 border-[#C7DCFF] bg-white p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#187A41]">
              Family Progress Report
            </p>
            <h1
              className="mt-0.5 text-2xl font-bold tracking-tight text-[#10213F] sm:text-3xl"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {childName}&apos;s Learning Progress
            </h1>
            <p className="mt-1 text-xs text-[#4A5B78] sm:text-sm">
              Daily goal: {dailyLimitMinutes} min · Garden seeds:{' '}
              <span className="font-bold tabular-nums text-[#187A41]">
                {gardenSeeds} / 5
              </span>
            </p>
          </div>

          <button
            type="button"
            onClick={() => onNavigateActivity('home')}
            className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-[#C7DCFF] bg-[#F5F8FC] px-3.5 text-xs font-bold text-[#0A2A66] transition-colors hover:bg-[#E3EEFF] whitespace-nowrap"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Dashboard</span>
          </button>
        </div>

        {/* 2x2 Key Metrics Grid (identical mobile & tablet; 4-up on wide desktop xl) */}
        <div className="mt-5 grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
          <div className="rounded-2xl border border-[#C7DCFF] bg-[#F8FAFC] p-3.5 sm:p-4">
            <div className="flex items-center justify-between text-[11px] font-semibold text-[#4A5B78] sm:text-xs">
              <span>Visitation Streak</span>
              <Flame className="h-4 w-4 shrink-0 text-[#187A41]" />
            </div>
            <div
              className="mt-1.5 text-xl font-bold tabular-nums text-[#10213F] sm:text-2xl"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {streak.currentStreak} {streak.currentStreak === 1 ? 'day' : 'days'}
            </div>
            <p className="mt-0.5 text-[11px] text-[#4A5B78] tabular-nums">
              Best: {streak.longestStreak} · Visits: {streak.totalVisitDays}
            </p>
          </div>

          <div className="rounded-2xl border border-[#C7DCFF] bg-[#F8FAFC] p-3.5 sm:p-4">
            <div className="flex items-center justify-between text-[11px] font-semibold text-[#4A5B78] sm:text-xs">
              <span>Alphabet Traced</span>
              <Sprout className="h-4 w-4 shrink-0 text-[#187A41]" />
            </div>
            <div
              className="mt-1.5 text-xl font-bold tabular-nums text-[#187A41] sm:text-2xl"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {tracedLetters.length} / {ALPHABET_TRACE_ITEMS.length}
            </div>
            <p className="mt-0.5 text-[11px] text-[#4A5B78]">Letters A–Z mastered</p>
          </div>

          <div className="rounded-2xl border border-[#C7DCFF] bg-[#F8FAFC] p-3.5 sm:p-4">
            <div className="flex items-center justify-between text-[11px] font-semibold text-[#4A5B78] sm:text-xs">
              <span>Riddles Solved</span>
              <HelpCircle className="h-4 w-4 shrink-0 text-[#1F6FEB]" />
            </div>
            <div
              className="mt-1.5 text-xl font-bold tabular-nums text-[#1F6FEB] sm:text-2xl"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {totalRiddlesSolved} / {TOTAL_RIDDLES}
            </div>
            <p className="mt-0.5 flex items-center gap-1 text-[11px] text-[#4A5B78] tabular-nums">
              <Star className="h-3 w-3 shrink-0 text-[#1F6FEB]" />
              <span>
                {totalRiddleStars} stars · Week {activeWeek}
              </span>
            </p>
          </div>

          <div className="rounded-2xl border border-[#C7DCFF] bg-[#F8FAFC] p-3.5 sm:p-4">
            <div className="flex items-center justify-between text-[11px] font-semibold text-[#4A5B78] sm:text-xs">
              <span>Circle Time Rhymes</span>
              <BookOpen className="h-4 w-4 shrink-0 text-[#0A2A66]" />
            </div>
            <div
              className="mt-1.5 text-xl font-bold tabular-nums text-[#10213F] sm:text-2xl"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {exploredRhymesCount} / {totalRhymeCards}
            </div>
            <p className="mt-0.5 text-[11px] text-[#4A5B78] tabular-nums">
              {countingSheetsCount}/{TOTAL_COUNTING_SHEETS} counting sheets
            </p>
          </div>
        </div>

        {/* Meadow Growth & Overall Progress Bar */}
        <div className="mt-5 flex flex-col items-start justify-between gap-3 rounded-2xl bg-[#E3F6EA] p-4 sm:flex-row sm:items-center">
          <div className="w-full flex-1">
            <div className="flex items-center justify-between text-xs font-bold text-[#10213F] sm:text-sm">
              <span>Overall Meadow Mastery</span>
              <span className="tabular-nums text-[#187A41]">{overallPercent}%</span>
            </div>
            <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-white">
              <div
                className="h-full rounded-full bg-[#187A41] transition-all duration-300"
                style={{ width: `${Math.max(4, overallPercent)}%` }}
              />
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0" aria-label={`Meadow ${gardenSeeds} of 5`}>
            {[1, 2, 3, 4, 5].map((stage) => (
              <MeadowPlantIcon key={stage} stage={stage} grown={stage <= gardenSeeds} />
            ))}
          </div>
        </div>
      </section>

      {/* Stacked on Mobile & Tablet (< xl); Side-by-Side 2-Column on Wide Desktop */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
        {/* Alphabet A-Z Mastery */}
        <section className="rounded-[24px] border-2 border-[#C7DCFF] bg-white p-5 xl:col-span-6">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2
                className="text-lg font-bold text-[#10213F]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Alphabet Tracing (A–Z)
              </h2>
              <p className="mt-0.5 text-xs text-[#4A5B78]">
                Green letters are traced and completed.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigateActivity('trace')}
              className="inline-flex h-9 items-center rounded-xl bg-[#187A41] px-3 text-xs font-bold text-white transition-colors hover:bg-[#136234] whitespace-nowrap"
            >
              Practice A–Z
            </button>
          </div>

          <div className="mt-4 grid grid-cols-7 gap-1.5 sm:grid-cols-9 sm:gap-2">
            {ALPHABET_TRACE_ITEMS.map((item) => {
              const done = tracedLetters.includes(item.label);
              return (
                <div
                  key={item.label}
                  title={`${item.label} for ${item.word}${done ? ' (Completed)' : ''}`}
                  className={`flex h-10 flex-col items-center justify-center rounded-xl border text-xs font-bold ${
                    done
                      ? 'border-[#187A41] bg-[#E3F6EA] text-[#187A41]'
                      : 'border-slate-200 bg-[#F8FAFC] text-[#64748B]'
                  }`}
                  style={{ fontFamily: 'var(--font-toddler)' }}
                >
                  <span className="leading-none">{item.label}</span>
                  {done && <Check className="mt-0.5 h-2.5 w-2.5" />}
                </div>
              );
            })}
          </div>
        </section>

        {/* Brainzilla Weekly Riddles & Ms. Clover Awards */}
        <section className="rounded-[24px] border-2 border-[#C7DCFF] bg-white p-5 xl:col-span-6">
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <h2
                className="text-lg font-bold text-[#10213F]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Weekly Riddles &amp; Awards
              </h2>
              <p className="mt-0.5 truncate text-xs text-[#4A5B78]">
                {RIDDLE_WEEKS[activeWeek - 1]?.title} · {activeWeekStatus.statusMessage}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigateActivity('explore')}
              className="inline-flex h-9 items-center rounded-xl bg-[#1F6FEB] px-3 text-xs font-bold text-white transition-colors hover:bg-[#0A2A66] whitespace-nowrap shrink-0"
            >
              Play Riddles
            </button>
          </div>

          {completedWeeks.length === 0 ? (
            <div className="mt-4 rounded-2xl border border-dashed border-[#C7DCFF] bg-[#F8FAFC] p-5 text-center">
              <Award className="mx-auto h-7 w-7 text-[#1F6FEB]" />
              <p className="mt-2 text-xs font-bold text-[#10213F] sm:text-sm">
                No weekly report cards yet
              </p>
              <p className="mt-1 text-xs text-[#4A5B78]">
                Solve all 6 riddles in Week 1 to earn your first graded trophy from Ms. Clover.
              </p>
            </div>
          ) : (
            <div className="mt-4 space-y-2.5">
              {completedWeeks.slice(0, 5).map((week) => (
                <div
                  key={week.weekNumber}
                  className="flex items-center justify-between rounded-2xl border border-[#C7DCFF] bg-[#F8FAFC] px-3.5 py-2.5"
                >
                  <div>
                    <div className="text-xs font-bold text-[#10213F] sm:text-sm">
                      Week {week.weekNumber} · {week.grade.awardTitle}
                    </div>
                    <div className="text-[11px] text-[#4A5B78] tabular-nums">
                      {week.grade.starsEarned} / {week.grade.maxStars} stars ·{' '}
                      {week.grade.firstTryCount} first-try
                    </div>
                  </div>
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#E3F6EA] text-xs font-bold text-[#187A41]">
                    {week.grade.letterGrade}
                  </span>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>

      {/* 2x2 Activity Milestones Grid across Mobile & Tablet (4-across on wide Desktop) */}
      <section className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
        <div className="flex flex-col justify-between gap-3 rounded-2xl border-2 border-[#C7DCFF] bg-white p-4">
          <div>
            <div className="text-[11px] font-semibold text-[#4A5B78]">Circle Time Book</div>
            <div className="mt-1 text-base font-bold tabular-nums text-[#10213F] sm:text-lg">
              {exploredRhymesCount} / {totalRhymeCards} rhymes
            </div>
          </div>
          <button
            type="button"
            onClick={() => onNavigateActivity('rhymes')}
            className="inline-flex h-9 w-fit items-center rounded-xl border border-[#C7DCFF] bg-[#F5F8FC] px-3 text-xs font-bold text-[#0A2A66] hover:bg-[#E3EEFF]"
          >
            Open Rhymes
          </button>
        </div>

        <div className="flex flex-col justify-between gap-3 rounded-2xl border-2 border-[#C7DCFF] bg-white p-4">
          <div>
            <div className="text-[11px] font-semibold text-[#4A5B78]">Alphabet A–Z</div>
            <div className="mt-1 text-base font-bold tabular-nums text-[#10213F] sm:text-lg">
              {tracedLetters.length} / {ALPHABET_TRACE_ITEMS.length} letters
            </div>
          </div>
          <button
            type="button"
            onClick={() => onNavigateActivity('trace')}
            className="inline-flex h-9 w-fit items-center rounded-xl border border-[#C7DCFF] bg-[#F5F8FC] px-3 text-xs font-bold text-[#0A2A66] hover:bg-[#E3EEFF]"
          >
            Open Trace
          </button>
        </div>

        <div className="flex flex-col justify-between gap-3 rounded-2xl border-2 border-[#C7DCFF] bg-white p-4">
          <div>
            <div className="text-[11px] font-semibold text-[#4A5B78]">Count &amp; Write</div>
            <div className="mt-1 text-base font-bold tabular-nums text-[#10213F] sm:text-lg">
              {countingSheetsCount} / {TOTAL_COUNTING_SHEETS} sheets
            </div>
          </div>
          <button
            type="button"
            onClick={() => onNavigateActivity('counting')}
            className="inline-flex h-9 w-fit items-center rounded-xl border border-[#C7DCFF] bg-[#F5F8FC] px-3 text-xs font-bold text-[#0A2A66] hover:bg-[#E3EEFF]"
          >
            Open Counting
          </button>
        </div>

        <div className="flex flex-col justify-between gap-3 rounded-2xl border-2 border-[#C7DCFF] bg-white p-4">
          <div>
            <div className="text-[11px] font-semibold text-[#4A5B78]">Interactive Stories</div>
            <div className="mt-1 text-base font-bold tabular-nums text-[#10213F] sm:text-lg">
              {watchScenesCount} / {TOTAL_WATCH_SCENES} scenes
            </div>
          </div>
          <button
            type="button"
            onClick={() => onNavigateActivity('watch')}
            className="inline-flex h-9 w-fit items-center gap-1 rounded-xl border border-[#C7DCFF] bg-[#F5F8FC] px-3 text-xs font-bold text-[#0A2A66] hover:bg-[#E3EEFF]"
          >
            <Play className="h-3 w-3" />
            <span>Watch</span>
          </button>
        </div>
      </section>
    </div>
  );
};
