import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Award,
  Calendar,
  Check,
  ChevronDown,
  ChevronUp,
  Flame,
  Lightbulb,
  Lock,
  RotateCcw,
  Sparkles,
  Star,
  Volume2,
} from 'lucide-react';
import {
  BRAINZILLA_RIDDLES,
  BookRiddle,
  computeRiddleGrade,
  GradeAwardResult,
  getRiddlesForWeek,
  RIDDLE_WEEKS,
  RIDDLES_PER_WEEK,
  TOTAL_WEEKS,
} from '../../data/riddlesBook';
import { TeacherContext, UseTeacherVoiceReturn } from '../../hooks/useTeacherVoice';
import {
  computeStreakMetrics,
  getActivePlayableWeek,
  getLocalDateKey,
  getWeekUnlockStatus,
  recordDailyVisit,
  RiddleStreakState,
  saveRiddleProgress,
  SolvedRiddleRecord,
} from '../../utils/riddleStreakEngine';
import { RiddleAwardBadge, RiddleVisual } from './RiddleVisuals';

interface RiddleGameActivityProps {
  childName: string;
  autoSpeak: boolean;
  reduceMotion: boolean;
  voice: UseTeacherVoiceReturn;
  onBackHome: () => void;
  onEarnedSeed: () => void;
  onCelebrate: () => void;
  onOpenCalmDown: () => void;
  onContextChange: (ctx: TeacherContext) => void;
}

export const RiddleGameActivity: React.FC<RiddleGameActivityProps> = ({
  childName,
  autoSpeak,
  reduceMotion,
  voice,
  onBackHome,
  onEarnedSeed,
  onCelebrate,
  onOpenCalmDown,
  onContextChange,
}) => {
  const [progress, setProgress] = useState<RiddleStreakState>(() =>
    recordDailyVisit()
  );

  const [selectedWeek, setSelectedWeek] = useState<number>(() =>
    getActivePlayableWeek(progress)
  );
  const [roadmapOpen, setRoadmapOpen] = useState(false);

  // Per-session replay state (for replaying an already-completed week)
  const [replayMode, setReplayMode] = useState(false);
  const [replayIndex, setReplayIndex] = useState(0);
  const [replayGrades, setReplayGrades] = useState<SolvedRiddleRecord[]>([]);

  // Per-question UI state
  const [clueLevel, setClueLevel] = useState<0 | 1 | 2>(0);
  const [wrongOptionIds, setWrongOptionIds] = useState<string[]>([]);
  const [justSolved, setJustSolved] = useState<SolvedRiddleRecord | null>(null);
  const [showReportCard, setShowReportCard] = useState(false);

  // Ensure daily visit is recorded whenever the child opens this activity
  useEffect(() => {
    const updated = recordDailyVisit();
    setProgress(updated);
  }, []);

  const streak = useMemo(
    () => computeStreakMetrics(progress.visitDates),
    [progress.visitDates]
  );

  const totalSolvedCount = useMemo(
    () => Object.keys(progress.solvedRiddles).length,
    [progress.solvedRiddles]
  );

  const weekMeta = useMemo(
    () =>
      RIDDLE_WEEKS.find((w) => w.weekNumber === selectedWeek) ||
      RIDDLE_WEEKS[0],
    [selectedWeek]
  );

  const weekStatus = useMemo(
    () => getWeekUnlockStatus(selectedWeek, progress),
    [progress, selectedWeek]
  );

  const nextWeekStatus = useMemo(
    () =>
      selectedWeek < TOTAL_WEEKS
        ? getWeekUnlockStatus(selectedWeek + 1, progress)
        : null,
    [progress, selectedWeek]
  );

  const weekRiddles: BookRiddle[] = useMemo(
    () => getRiddlesForWeek(selectedWeek),
    [selectedWeek]
  );

  // Determine the strict sequential active riddle within the selected week
  const sequentialIndex = useMemo(() => {
    if (replayMode) return replayIndex;
    const firstUnsolvedIdx = weekRiddles.findIndex(
      (r) => !progress.solvedRiddles[r.bookNumber]
    );
    return firstUnsolvedIdx === -1 ? weekRiddles.length - 1 : firstUnsolvedIdx;
  }, [progress.solvedRiddles, replayIndex, replayMode, weekRiddles]);

  const riddle = weekRiddles[sequentialIndex] || weekRiddles[0];

  // Live star totals for the current week
  const activeWeekRecords: SolvedRiddleRecord[] = useMemo(() => {
    if (replayMode) return replayGrades;
    return weekRiddles
      .map((r) => progress.solvedRiddles[r.bookNumber])
      .filter((rec): rec is SolvedRiddleRecord => Boolean(rec));
  }, [progress.solvedRiddles, replayGrades, replayMode, weekRiddles]);

  const totalStarsInWeekSoFar = useMemo(
    () => activeWeekRecords.reduce((sum, rec) => sum + rec.stars, 0),
    [activeWeekRecords]
  );

  const reportCardResult: GradeAwardResult = useMemo(() => {
    const saved = progress.completedWeeks[selectedWeek]?.grade;
    if (!replayMode && saved && activeWeekRecords.length === weekRiddles.length) {
      return saved;
    }
    const stars = activeWeekRecords.reduce((sum, e) => sum + e.stars, 0);
    const firstTries = activeWeekRecords.filter((e) => e.stars === 3).length;
    const cluesUsed = activeWeekRecords.filter((e) => e.usedClue).length;
    return computeRiddleGrade(
      stars,
      weekRiddles.length,
      firstTries,
      cluesUsed,
      childName
    );
  }, [
    activeWeekRecords,
    childName,
    progress.completedWeeks,
    replayMode,
    selectedWeek,
    weekRiddles.length,
  ]);

  // If the selected week is already completed and we aren't replaying or actively viewing justSolved, show the Report Card
  useEffect(() => {
    if (weekStatus.isCompleted && !replayMode && !justSolved) {
      setShowReportCard(true);
    }
  }, [justSolved, replayMode, weekStatus.isCompleted]);

  useEffect(() => {
    if (!weekStatus.isUnlocked) {
      onContextChange({
        childName,
        activity: `Week ${selectedWeek} Locked · Visitation Streak`,
        detail: `${weekStatus.statusMessage} (Current streak: ${streak.currentStreak} days)`,
      });
      return;
    }

    if (showReportCard) {
      onContextChange({
        childName,
        activity: `Week ${selectedWeek} Award Ceremony`,
        detail: `Grade ${reportCardResult.letterGrade} · ${reportCardResult.awardTitle}`,
      });
      return;
    }

    onContextChange({
      childName,
      activity: `Week ${selectedWeek} · ${riddle.categoryLabel}`,
      detail: `${riddle.question} (Sequential #${riddle.bookNumber} of ${BRAINZILLA_RIDDLES.length})`,
    });

    const spokenIntro = `Riddle number ${riddle.bookNumber}: ${riddle.question}`;
    if (autoSpeak) {
      void voice.speakText(spokenIntro);
    } else {
      voice.setLocalCaption(
        `${riddle.question} Tap "Need a clue?" anytime for Ms. Clover's hint!`
      );
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    selectedWeek,
    sequentialIndex,
    showReportCard,
    weekStatus.isUnlocked,
    replayMode,
  ]);

  const selectWeek = (weekNumber: number) => {
    voice.stopAudio();
    setSelectedWeek(weekNumber);
    setReplayMode(false);
    setReplayIndex(0);
    setReplayGrades([]);
    setClueLevel(0);
    setWrongOptionIds([]);
    setJustSolved(null);
    const targetStatus = getWeekUnlockStatus(weekNumber, progress);
    setShowReportCard(targetStatus.isCompleted);
    setRoadmapOpen(false);
  };

  const startReplayWeek = () => {
    voice.stopAudio();
    setReplayMode(true);
    setReplayIndex(0);
    setReplayGrades([]);
    setClueLevel(0);
    setWrongOptionIds([]);
    setJustSolved(null);
    setShowReportCard(false);
  };

  const handleRevealClue = () => {
    if (justSolved) return;
    const nextLevel: 1 | 2 = clueLevel === 0 ? 1 : 2;
    setClueLevel(nextLevel);
    const clueText = nextLevel === 1 ? riddle.clue : riddle.secondClue;
    void voice.speakText(`Here is a clue, ${childName}: ${clueText}`);
  };

  const handleOptionTap = (optId: string) => {
    if (justSolved) return;

    if (optId === riddle.answerId) {
      const attempts = wrongOptionIds.length + 1;
      const usedClue = clueLevel > 0;
      let earnedStars: 1 | 2 | 3 = 3;
      if (attempts === 1 && !usedClue) {
        earnedStars = 3;
      } else if (attempts <= 2 && wrongOptionIds.length <= 1) {
        earnedStars = 2;
      } else {
        earnedStars = 1;
      }

      const record: SolvedRiddleRecord = {
        bookNumber: riddle.bookNumber,
        stars: earnedStars,
        usedClue,
        attempts,
        solvedAt: new Date().toISOString(),
      };

      setJustSolved(record);

      if (replayMode) {
        setReplayGrades((prev) => [
          ...prev.filter((item) => item.bookNumber !== riddle.bookNumber),
          record,
        ]);
      } else {
        const nextSolvedMap = {
          ...progress.solvedRiddles,
          [riddle.bookNumber]: record,
        };
        const updatedProgress: RiddleStreakState = {
          ...progress,
          solvedRiddles: nextSolvedMap,
        };
        saveRiddleProgress(updatedProgress);
        setProgress(updatedProgress);
      }

      onCelebrate();
      if (earnedStars === 3) {
        onEarnedSeed();
      }

      const starPraise =
        earnedStars === 3
          ? '3 gold stars for solving on your first try!'
          : earnedStars === 2
          ? '2 bright stars for clever thinking!'
          : '1 sprout star for sticking with it!';

      const spokenWin = `${riddle.successLine} Ms. Clover gives you ${starPraise}`;
      if (autoSpeak) {
        void voice.speakText(spokenWin);
      } else {
        voice.setLocalCaption(spokenWin);
      }
    } else {
      if (!wrongOptionIds.includes(optId)) {
        setWrongOptionIds((prev) => [...prev, optId]);
      }
      const nextClueLevel: 1 | 2 = clueLevel === 0 ? 1 : 2;
      if (clueLevel === 0) {
        setClueLevel(1);
      }
      const gentleClue =
        nextClueLevel === 1
          ? `Good try! Here is a clue: ${riddle.clue}`
          : `Almost! Try this extra clue: ${riddle.secondClue}`;
      if (autoSpeak) {
        void voice.speakText(gentleClue);
      } else {
        voice.setLocalCaption(gentleClue);
      }
    }
  };

  const handleNextOrFinish = () => {
    if (!justSolved) return;

    const isLastInWeek = sequentialIndex >= weekRiddles.length - 1;
    if (!isLastInWeek) {
      if (replayMode) {
        setReplayIndex((i) => i + 1);
      }
      setClueLevel(0);
      setWrongOptionIds([]);
      setJustSolved(null);
      return;
    }

    // Finished all 6 riddles in this week!
    const allSixRecords = replayMode
      ? replayGrades
      : weekRiddles
          .map((r) => progress.solvedRiddles[r.bookNumber])
          .filter((rec): rec is SolvedRiddleRecord => Boolean(rec));

    const stars = allSixRecords.reduce((s, r) => s + r.stars, 0);
    const firstTries = allSixRecords.filter((r) => r.stars === 3).length;
    const cluesUsed = allSixRecords.filter((r) => r.usedClue).length;
    const finalGrade = computeRiddleGrade(
      stars,
      weekRiddles.length,
      firstTries,
      cluesUsed,
      childName
    );

    if (!replayMode && !progress.completedWeeks[selectedWeek]) {
      const now = new Date();
      const updatedProgress: RiddleStreakState = {
        ...progress,
        completedWeeks: {
          ...progress.completedWeeks,
          [selectedWeek]: {
            weekNumber: selectedWeek,
            completedAt: now.toISOString(),
            completedDate: getLocalDateKey(now),
            grade: finalGrade,
          },
        },
      };
      saveRiddleProgress(updatedProgress);
      setProgress(updatedProgress);
    }

    setJustSolved(null);
    setClueLevel(0);
    setWrongOptionIds([]);
    setShowReportCard(true);
    onEarnedSeed();
    onCelebrate();

    if (autoSpeak) {
      void voice.speakText(finalGrade.teacherPraise);
    } else {
      voice.setLocalCaption(finalGrade.teacherPraise);
    }
  };

  /* --------------------------------------------------------------------------
     SHARED HEADER: STREAK BADGE, PROGRESS & COLLAPSIBLE 48-WEEK ROADMAP
     -------------------------------------------------------------------------- */
  const renderStreakAndRoadmapHeader = () => (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-slate-200 bg-[#F5F8FC] px-3 text-sm font-bold text-[#10213F] transition-colors hover:border-[#1F6FEB] hover:bg-[#E3EEFF]"
        >
          <ArrowLeft className="h-4 w-4" />
          Home
        </button>

        <div className="flex flex-wrap items-center gap-1.5">
          <div
            className="inline-flex items-center gap-1 rounded-full bg-[#FEF3C7] px-3 py-1 text-xs font-bold text-[#92400E]"
            title={`Longest streak: ${streak.longestStreak} days`}
          >
            <Flame className="h-3.5 w-3.5 fill-[#F97316] text-[#EA580C]" />
            <span>
              {streak.currentStreak}-Day Streak
            </span>
          </div>

          <span className="rounded-full bg-[#E3EEFF] px-3 py-1 text-xs font-bold text-[#0A2A66]">
            {totalSolvedCount} / {BRAINZILLA_RIDDLES.length} Solved
          </span>
        </div>
      </div>

      {/* Week Banner + Roadmap Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#C7DCFF] bg-[#F5F8FC] px-4 py-3">
        <div>
          <div className="text-xs font-bold uppercase tracking-wide text-[#1F6FEB]">
            Week {selectedWeek} of {TOTAL_WEEKS} · Sequential Play
          </div>
          <div className="text-base font-bold text-[#10213F]">
            {weekMeta.title} ({weekMeta.subtitle})
          </div>
        </div>

        <button
          type="button"
          onClick={() => setRoadmapOpen((o) => !o)}
          className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-[#C7DCFF] bg-white px-3.5 text-sm font-bold text-[#0A2A66] hover:bg-[#E3EEFF]"
        >
          <Calendar className="h-4 w-4 text-[#1F6FEB]" />
          48-Week Journey
          {roadmapOpen ? (
            <ChevronUp className="h-4 w-4" />
          ) : (
            <ChevronDown className="h-4 w-4" />
          )}
        </button>
      </div>

      {/* Collapsible 48-Week Roadmap Drawer */}
      {roadmapOpen && (
        <div className="rounded-2xl border-2 border-[#C7DCFF] bg-[#F5F8FC] p-4">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs font-bold uppercase tracking-wide text-[#4A5B78]">
              Riddles unlock one week after another · Daily visits speed up the 7-day wait!
            </p>
            <span className="text-xs font-bold text-[#187A41]">
              Total Visit Days: {streak.totalVisitDays}
            </span>
          </div>

          <div className="grid max-h-[260px] grid-cols-2 gap-2 overflow-y-auto pr-1 sm:grid-cols-3 md:grid-cols-4">
            {RIDDLE_WEEKS.map((wk) => {
              const st = getWeekUnlockStatus(wk.weekNumber, progress);
              const isSelected = wk.weekNumber === selectedWeek;
              return (
                <button
                  key={wk.id}
                  type="button"
                  onClick={() => selectWeek(wk.weekNumber)}
                  className={`flex flex-col items-start rounded-xl border-2 px-3 py-2 text-left transition-colors ${
                    isSelected
                      ? 'border-[#1F6FEB] bg-[#E3EEFF]'
                      : st.isCompleted
                      ? 'border-[#B6E8CA] bg-[#E3F6EA]'
                      : st.isUnlocked
                      ? 'border-[#C7DCFF] bg-white hover:bg-[#E3EEFF]'
                      : 'border-slate-200 bg-white/70 opacity-80 hover:border-slate-300'
                  }`}
                >
                  <div className="flex w-full items-center justify-between gap-1">
                    <span className="text-xs font-bold text-[#10213F]">
                      Week {wk.weekNumber}
                    </span>
                    {st.isCompleted ? (
                      <Check className="h-3.5 w-3.5 text-[#187A41]" />
                    ) : st.isUnlocked ? (
                      <Sparkles className="h-3.5 w-3.5 text-[#1F6FEB]" />
                    ) : (
                      <Lock className="h-3.5 w-3.5 text-slate-400" />
                    )}
                  </div>
                  <span className="mt-0.5 text-[11px] font-semibold text-[#4A5B78]">
                    #{wk.startBookNumber}–#{wk.endBookNumber}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );

  /* --------------------------------------------------------------------------
     LOCKED FUTURE WEEK VIEW (WEEKLY COOLDOWN + VISITATION STREAK EXPLAINER)
     -------------------------------------------------------------------------- */
  if (!weekStatus.isUnlocked) {
    const prevWeekNum = selectedWeek - 1;
    const prevDone = Boolean(progress.completedWeeks[prevWeekNum]);
    const activePlayable = getActivePlayableWeek(progress);

    return (
      <section className="flex flex-col gap-5 rounded-[28px] border-2 border-[#C7DCFF] bg-white p-6 md:p-8">
        {renderStreakAndRoadmapHeader()}

        <div className="flex flex-col items-center rounded-[26px] border-2 border-[#C7DCFF] bg-[#E3EEFF] p-6 text-center">
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-[#1F6FEB] shadow-xs">
            <Lock className="h-8 w-8" />
          </span>

          <h2
            className="mt-4 text-2xl font-bold text-[#10213F]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Week {selectedWeek} Is Waiting to Sprout!
          </h2>

          <p className="mt-2 max-w-md text-base font-medium text-[#10213F]">
            {weekStatus.statusMessage}
          </p>

          {/* Streak & Cooldown Metrics */}
          <div className="mt-5 grid w-full max-w-md grid-cols-3 gap-3">
            <div className="rounded-2xl bg-white px-3 py-3">
              <div className="text-xl font-bold text-[#EA580C]">
                {streak.currentStreak}
              </div>
              <div className="text-xs font-bold text-[#4A5B78]">Day Streak</div>
            </div>
            <div className="rounded-2xl bg-white px-3 py-3">
              <div className="text-xl font-bold text-[#1F6FEB]">
                {prevDone ? `${weekStatus.daysRemaining}d` : 'Locked'}
              </div>
              <div className="text-xs font-bold text-[#4A5B78]">
                {prevDone ? 'Days Left' : `Need Week ${prevWeekNum}`}
              </div>
            </div>
            <div className="rounded-2xl bg-white px-3 py-3">
              <div className="text-xl font-bold text-[#187A41]">
                +{weekStatus.streakBonusDays}d
              </div>
              <div className="text-xs font-bold text-[#4A5B78]">Streak Boost</div>
            </div>
          </div>

          <p className="mt-4 max-w-md text-xs font-semibold text-[#4A5B78]">
            New weekly riddle packs open 7 days after finishing the previous week—or sooner when you visit every day to keep your streak glowing!
          </p>

          <div className="mt-5 flex flex-wrap justify-center gap-3">
            {activePlayable !== selectedWeek && (
              <button
                type="button"
                onClick={() => selectWeek(activePlayable)}
                className="inline-flex min-h-[52px] items-center gap-2 rounded-[18px] bg-[#187A41] px-5 text-base font-bold text-white hover:bg-[#136033]"
              >
                <Sparkles className="h-5 w-5" />
                Go to Week {activePlayable}
              </button>
            )}
            {prevDone && (
              <button
                type="button"
                onClick={() => selectWeek(prevWeekNum)}
                className="inline-flex min-h-[52px] items-center gap-2 rounded-[18px] border-2 border-[#1F6FEB] bg-white px-5 text-base font-bold text-[#0A2A66] hover:bg-[#F5F8FC]"
              >
                <Award className="h-5 w-5" />
                View Week {prevWeekNum} Award
              </button>
            )}
          </div>
        </div>
      </section>
    );
  }

  /* --------------------------------------------------------------------------
     MS. CLOVER'S GRADE & AWARD CEREMONY VIEW (END OF WEEKLY PACK)
     -------------------------------------------------------------------------- */
  if (showReportCard) {
    const hasNextWeek = selectedWeek < TOTAL_WEEKS;
    const nextUnlocked = nextWeekStatus?.isUnlocked;

    return (
      <section className="flex flex-col gap-5 rounded-[28px] border-2 border-[#C7DCFF] bg-white p-6 md:p-8">
        {renderStreakAndRoadmapHeader()}

        {/* Award Certificate Card */}
        <div className="flex flex-col items-center rounded-[26px] border-2 border-[#B6E8CA] bg-[#E3F6EA] p-6 text-center">
          <RiddleAwardBadge tierId={reportCardResult.tierId} size={104} />

          <div className="mt-4 inline-flex items-center gap-3 rounded-2xl bg-white px-5 py-2 shadow-xs">
            <span className="text-sm font-bold uppercase tracking-wide text-[#4A5B78]">
              Week {selectedWeek} Grade
            </span>
            <span
              className="text-3xl font-bold text-[#187A41]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {reportCardResult.letterGrade}
            </span>
          </div>

          <h2
            className="mt-3 text-2xl font-bold text-[#10213F] md:text-3xl"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {reportCardResult.awardTitle}
          </h2>
          <p className="mt-2 max-w-md text-base font-medium text-[#10213F]">
            {reportCardResult.teacherPraise}
          </p>

          {/* Metrics Row */}
          <div className="mt-5 grid w-full max-w-md grid-cols-3 gap-3">
            <div className="rounded-2xl bg-white px-3 py-3">
              <div className="text-xl font-bold text-[#1F6FEB]">
                {reportCardResult.starsEarned}/{reportCardResult.maxStars}
              </div>
              <div className="text-xs font-bold text-[#4A5B78]">Stars</div>
            </div>
            <div className="rounded-2xl bg-white px-3 py-3">
              <div className="text-xl font-bold text-[#187A41]">
                {reportCardResult.firstTryCount}/{reportCardResult.totalQuestions}
              </div>
              <div className="text-xs font-bold text-[#4A5B78]">First Try</div>
            </div>
            <div className="rounded-2xl bg-white px-3 py-3">
              <div className="text-xl font-bold text-[#EA580C]">
                {streak.currentStreak}d
              </div>
              <div className="text-xs font-bold text-[#4A5B78]">Visit Streak</div>
            </div>
          </div>
        </div>

        {/* Weekly Unlock / Visitation Streak Status Banner */}
        {hasNextWeek && nextWeekStatus && (
          <div
            className={`flex flex-wrap items-center justify-between gap-3 rounded-[22px] border-2 px-5 py-4 ${
              nextUnlocked
                ? 'border-[#B6E8CA] bg-[#E3F6EA]'
                : 'border-[#C7DCFF] bg-[#E3EEFF]'
            }`}
          >
            <div className="flex items-start gap-3">
              {nextUnlocked ? (
                <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-[#187A41]" />
              ) : (
                <Calendar className="mt-0.5 h-5 w-5 shrink-0 text-[#1F6FEB]" />
              )}
              <div>
                <p className="text-sm font-bold text-[#10213F]">
                  Next Pack: Week {selectedWeek + 1} (Riddles #{selectedWeek * RIDDLES_PER_WEEK + 1}–#{(selectedWeek + 1) * RIDDLES_PER_WEEK})
                </p>
                <p className="text-xs font-semibold text-[#4A5B78]">
                  {nextWeekStatus.statusMessage}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => selectWeek(selectedWeek + 1)}
              className={`min-h-[44px] rounded-xl px-4 text-sm font-bold text-white ${
                nextUnlocked
                  ? 'bg-[#187A41] hover:bg-[#136033]'
                  : 'bg-[#0A2A66] hover:bg-[#1F6FEB]'
              }`}
            >
              {nextUnlocked
                ? `Play Week ${selectedWeek + 1}`
                : `Check Countdown`}
            </button>
          </div>
        )}

        {/* Per-Riddle Star Breakdown */}
        <div className="rounded-[22px] border border-[#E3EEFF] bg-[#F5F8FC] p-4">
          <p className="mb-3 text-xs font-bold uppercase tracking-wide text-[#4A5B78]">
            Week {selectedWeek} Sequential Riddle Breakdown
          </p>
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
            {weekRiddles.map((r) => {
              const entry = activeWeekRecords.find(
                (item) => item.bookNumber === r.bookNumber
              );
              const stars = entry?.stars || 0;
              return (
                <div
                  key={r.id}
                  className="flex items-center justify-between gap-2 rounded-2xl border border-[#C7DCFF] bg-white px-3 py-2.5"
                >
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-[#4A5B78]">
                      Riddle #{r.bookNumber}
                    </div>
                    <div className="truncate text-sm font-bold text-[#10213F]">
                      {r.answerLabel}
                    </div>
                  </div>
                  <div
                    className="flex shrink-0 items-center gap-0.5"
                    aria-label={`${stars} stars`}
                  >
                    {[1, 2, 3].map((s) => (
                      <Star
                        key={s}
                        className={`h-4 w-4 ${
                          s <= stars
                            ? 'fill-[#FACC15] text-[#D97706]'
                            : 'text-slate-300'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => void voice.speakText(reportCardResult.teacherPraise)}
            className="flex min-h-[60px] items-center justify-center gap-2 rounded-[20px] border-2 border-[#1F6FEB] bg-white px-4 text-base font-bold text-[#0A2A66] hover:bg-[#E3EEFF]"
          >
            <Volume2 className="h-5 w-5" />
            Hear Award
          </button>

          <button
            type="button"
            onClick={startReplayWeek}
            className="flex min-h-[60px] items-center justify-center gap-2 rounded-[20px] border-2 border-[#C7DCFF] bg-[#F5F8FC] px-4 text-base font-bold text-[#10213F] hover:bg-[#E3EEFF]"
          >
            <RotateCcw className="h-5 w-5" />
            Practice Week {selectedWeek} Again
          </button>
        </div>
      </section>
    );
  }

  /* --------------------------------------------------------------------------
     ACTIVE SEQUENTIAL RIDDLE STAGE
     -------------------------------------------------------------------------- */
  const maxStarsInWeek = weekRiddles.length * 3;
  const hasMissedMultiple = wrongOptionIds.length >= 2 && !justSolved;

  return (
    <section className="flex flex-col gap-4 rounded-[24px] border-2 border-[#C7DCFF] bg-white p-4 sm:p-6">
      {renderStreakAndRoadmapHeader()}

      {/* Sequential 1-by-1 Stepper inside Current Week */}
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex items-center gap-1 sm:gap-1.5" aria-label="Sequential riddle steps">
          {weekRiddles.map((r, idx) => {
            const solvedInSession = replayMode
              ? replayGrades.some((g) => g.bookNumber === r.bookNumber)
              : Boolean(progress.solvedRiddles[r.bookNumber]);
            const isCurrent = idx === sequentialIndex;
            const isLocked = idx > sequentialIndex && !solvedInSession;
            return (
              <div
                key={r.id}
                className={`flex h-8 w-8 items-center justify-center rounded-lg border-2 text-xs font-bold transition-colors sm:h-9 sm:w-9 sm:rounded-xl ${
                  isCurrent
                    ? 'border-[#1F6FEB] bg-[#1F6FEB] text-white'
                    : solvedInSession
                    ? 'border-[#B6E8CA] bg-[#E3F6EA] text-[#187A41]'
                    : 'border-slate-200 bg-[#F5F8FC] text-slate-400'
                }`}
                title={
                  isCurrent
                    ? `Playing Riddle #${r.bookNumber}`
                    : solvedInSession
                    ? `Solved Riddle #${r.bookNumber}`
                    : `Locked: Solve #${r.bookNumber - 1} first`
                }
              >
                {solvedInSession && !isCurrent ? (
                  <Check className="h-3.5 w-3.5" />
                ) : isLocked ? (
                  <Lock className="h-3 w-3" />
                ) : (
                  <span>{idx + 1}</span>
                )}
              </div>
            );
          })}
        </div>

        <div className="inline-flex items-center gap-1 rounded-full bg-[#FEF3C7] px-3 py-1 text-xs font-bold text-[#92400E]">
          <Star className="h-3.5 w-3.5 fill-[#F59E0B] text-[#D97706]" />
          <span>
            {totalStarsInWeekSoFar} / {maxStarsInWeek} Stars
          </span>
        </div>
      </div>

      {/* Question + Clue Stage */}
      <div className="rounded-[24px] bg-[#E3EEFF] p-5 md:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold uppercase tracking-wide text-[#0A2A66]">
            Riddle #{riddle.bookNumber} of {BRAINZILLA_RIDDLES.length} ·{' '}
            {riddle.categoryLabel.replace(` #${riddle.bookNumber}`, '')}
          </span>
          <button
            type="button"
            onClick={handleRevealClue}
            disabled={Boolean(justSolved) || clueLevel === 2}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-white px-3.5 text-sm font-bold text-[#187A41] shadow-xs transition-colors hover:bg-[#E3F6EA] disabled:opacity-50"
          >
            <Lightbulb className="h-4 w-4 text-[#D97706]" />
            {clueLevel === 0
              ? 'Need a clue?'
              : clueLevel === 1
              ? 'Another clue?'
              : 'Clues shown'}
          </button>
        </div>

        <h2 className="mt-2.5 text-lg font-bold leading-snug text-[#10213F] sm:text-xl">
          {riddle.question}
        </h2>

        {/* Clue Banner(s) */}
        {clueLevel >= 1 && (
          <div className="mt-4 space-y-2">
            <div className="flex items-start gap-2.5 rounded-2xl border border-[#B6E8CA] bg-[#E3F6EA] px-4 py-3 text-sm font-semibold text-[#187A41]">
              <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-[#D97706]" />
              <span>Clue 1: {riddle.clue}</span>
            </div>
            {clueLevel >= 2 && (
              <div className="flex items-start gap-2.5 rounded-2xl border border-[#C7DCFF] bg-white px-4 py-3 text-sm font-semibold text-[#0A2A66]">
                <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-[#1F6FEB]" />
                <span>Clue 2: {riddle.secondClue}</span>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Gentle calm-breath offer if stuck */}
      {hasMissedMultiple && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#B6E8CA] bg-[#E3F6EA] px-4 py-3">
          <p className="text-sm font-semibold text-[#187A41]">
            Take your time! Use the clues above or take one calm breath together.
          </p>
          <button
            type="button"
            onClick={onOpenCalmDown}
            className="min-h-[40px] rounded-xl bg-[#187A41] px-4 text-xs font-bold text-white"
          >
            Take a breath
          </button>
        </div>
      )}

      {/* 3 Aligned Visual Answer Cards (kept in grid on mobile & tablet) */}
      <div className="grid grid-cols-3 gap-2.5 sm:gap-3.5">
        {riddle.options.map((opt) => {
          const isWinner = justSolved && opt.id === riddle.answerId;
          const wasWrong = wrongOptionIds.includes(opt.id);
          return (
            <button
              key={opt.id}
              type="button"
              disabled={Boolean(justSolved)}
              onClick={() => handleOptionTap(opt.id)}
              className={`flex min-h-[128px] flex-col items-center justify-center gap-2 rounded-2xl border-2 p-2.5 transition-all sm:min-h-[146px] sm:gap-2.5 sm:p-3.5 ${
                reduceMotion ? '' : 'active:scale-[0.99]'
              } ${
                isWinner
                  ? 'border-[#187A41] bg-[#E3F6EA]'
                  : wasWrong
                  ? 'border-[#CBD5E1] bg-[#F5F8FC] opacity-60'
                  : 'border-[#1F6FEB] bg-white hover:bg-[#F5F8FC]'
              }`}
            >
              <RiddleVisual kind={opt.visual} size={56} />
              <span className="text-center text-xs font-bold leading-tight text-[#10213F] sm:text-sm">
                {opt.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* Ms. Clover Per-Question Grade Banner */}
      {justSolved && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-[22px] border-2 border-[#B6E8CA] bg-[#E3F6EA] px-5 py-4">
          <div className="max-w-lg">
            <p className="text-base font-bold text-[#187A41]">
              {riddle.successLine}
            </p>
            <p className="mt-0.5 text-xs font-semibold text-[#187A41]">
              Ms. Clover&apos;s Grade:{' '}
              {justSolved.stars === 3
                ? '3 Stars · First-Try Genius!'
                : justSolved.stars === 2
                ? '2 Stars · Clever Thinker!'
                : '1 Star · Great Effort!'}
            </p>
          </div>
          <div
            className="flex items-center gap-1"
            aria-label={`${justSolved.stars} of 3 stars`}
          >
            {[1, 2, 3].map((s) => (
              <Star
                key={s}
                className={`h-7 w-7 ${
                  s <= justSolved.stars
                    ? 'fill-[#FACC15] text-[#D97706]'
                    : 'text-[#B6E8CA]'
                }`}
              />
            ))}
          </div>
        </div>
      )}

      {/* Action Footer */}
      <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
        <button
          type="button"
          onClick={() =>
            void voice.speakText(
              justSolved
                ? riddle.successLine
                : clueLevel >= 1
                ? `${riddle.question} Clue: ${riddle.clue}`
                : riddle.question
            )
          }
          className="flex min-h-[54px] items-center justify-center gap-2 rounded-2xl border-2 border-[#1F6FEB] bg-white px-4 text-xs font-bold text-[#0A2A66] transition-colors hover:bg-[#E3EEFF] sm:text-sm"
        >
          <Volume2 className="h-5 w-5 shrink-0" />
          Hear question
        </button>

        <button
          type="button"
          disabled={!justSolved}
          onClick={handleNextOrFinish}
          className={`flex min-h-[54px] items-center justify-center gap-2 rounded-2xl px-4 text-xs font-bold text-white transition-colors disabled:opacity-45 sm:text-sm ${
            justSolved ? 'bg-[#187A41] hover:bg-[#136234]' : 'bg-[#0A2A66]'
          }`}
        >
          {justSolved && <Check className="h-5 w-5 shrink-0" />}
          {sequentialIndex < weekRiddles.length - 1
            ? `Unlock #${riddle.bookNumber + 1}`
            : `Finish Week ${selectedWeek}`}
        </button>
      </div>
    </section>
  );
};
