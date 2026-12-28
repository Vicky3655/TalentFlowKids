import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Check } from 'lucide-react';
import { TalentFarmLogo } from './TalentFarmLogo';
import { MeadowPlantIcon, SeedlingAvatar } from './toddler/BotanicalIllustrations';

export type LoadingTarget = 'dashboard' | 'progress';

interface LoadingStageProps {
  target: LoadingTarget;
  childName: string;
  reduceMotion: boolean;
  onComplete: () => void;
}

const LOADING_STEPS: Record<
  LoadingTarget,
  {
    headline: string;
    subline: string;
    milestones: string[];
    durationMs: number;
  }
> = {
  dashboard: {
    headline: 'Planting your calm learning meadow…',
    subline: 'Preparing Circle Time rhymes, A–Z tracing boards, and weekly riddles.',
    milestones: [
      'Setting up your calm garden space',
      'Opening 57 rhymes & A–Z letter guides',
      'Checking daily riddle visitation streak',
    ],
    durationMs: 1350,
  },
  progress: {
    headline: 'Gathering your learning progress…',
    subline: 'Calculating traced letters, solved riddles, streaks, and Ms. Clover awards.',
    milestones: [
      'Reviewing traced A–Z letters & counting sheets',
      'Tallying weekly Brainzilla riddle stars',
      'Preparing your family progress report',
    ],
    durationMs: 950,
  },
};

export const LoadingStage: React.FC<LoadingStageProps> = ({
  target,
  childName,
  reduceMotion,
  onComplete,
}) => {
  const config = LOADING_STEPS[target];
  const [progress, setProgress] = useState(14);
  const [activeStepIdx, setActiveStepIdx] = useState(0);

  useEffect(() => {
    const totalMs = reduceMotion ? 450 : config.durationMs;
    const start = performance.now();

    const intervalId = window.setInterval(() => {
      const elapsed = performance.now() - start;
      const ratio = Math.min(1, elapsed / totalMs);
      const eased = 14 + Math.round(ratio * 86);
      setProgress(eased);

      if (ratio >= 0.72) {
        setActiveStepIdx(2);
      } else if (ratio >= 0.35) {
        setActiveStepIdx(1);
      } else {
        setActiveStepIdx(0);
      }

      if (ratio >= 1) {
        window.clearInterval(intervalId);
      }
    }, 50);

    const finishTimer = window.setTimeout(() => {
      onComplete();
    }, totalMs + 120);

    return () => {
      window.clearInterval(intervalId);
      window.clearTimeout(finishTimer);
    };
  }, [config.durationMs, onComplete, reduceMotion, target]);

  return (
    <div
      className="flex min-h-screen flex-col items-center justify-center bg-[#E3EEFF] px-4 py-8 text-[#10213F]"
      role="status"
      aria-live="polite"
    >
      <div className="w-full max-w-md rounded-[28px] border-2 border-[#C7DCFF] bg-white p-6 text-center sm:p-7">
        <div className="flex justify-center">
          <TalentFarmLogo size="md" />
        </div>

        <div className="my-5 flex justify-center">
          <motion.div
            animate={reduceMotion ? {} : { y: [0, -5, 0] }}
            transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
            className="flex items-center gap-2.5 rounded-2xl bg-[#E3F6EA] px-5 py-3"
          >
            <SeedlingAvatar size={46} />
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <MeadowPlantIcon stage={1} grown />
              <MeadowPlantIcon stage={3} grown={activeStepIdx >= 1} />
              <MeadowPlantIcon stage={5} grown={activeStepIdx >= 2} />
            </div>
          </motion.div>
        </div>

        <p className="text-[11px] font-bold uppercase tracking-wider text-[#187A41]">
          {target === 'dashboard'
            ? `Getting Ready for ${childName}`
            : `${childName}'s Learning Garden`}
        </p>
        <h1
          className="mt-1 text-xl font-bold text-[#10213F] sm:text-2xl"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          {config.headline}
        </h1>
        <p className="mt-1.5 text-xs text-[#4A5B78] sm:text-sm">{config.subline}</p>

        {/* Smooth Progress Bar */}
        <div className="mt-5">
          <div className="h-3 w-full overflow-hidden rounded-full bg-[#E3EEFF]">
            <div
              className="h-full rounded-full bg-[#187A41] transition-all duration-150"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="mt-1.5 flex items-center justify-between text-xs font-semibold text-[#4A5B78]">
            <span>{target === 'dashboard' ? 'Opening Dashboard' : 'Opening Progress'}</span>
            <span className="tabular-nums text-[#1F6FEB]">{progress}%</span>
          </div>
        </div>

        {/* Sequential Loading Milestones */}
        <ul className="mt-5 space-y-2 text-left">
          {config.milestones.map((label, idx) => {
            const done = idx < activeStepIdx || progress === 100;
            const current = idx === activeStepIdx && progress < 100;
            return (
              <li
                key={label}
                className={`flex items-center gap-2.5 rounded-xl px-3.5 py-2 text-xs font-medium transition-colors sm:text-sm ${
                  done
                    ? 'bg-[#E3F6EA] text-[#10213F]'
                    : current
                    ? 'bg-[#F5F8FC] text-[#0A2A66]'
                    : 'bg-white text-[#64748B]'
                }`}
              >
                <span
                  className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${
                    done
                      ? 'bg-[#187A41] text-white'
                      : current
                      ? 'bg-[#1F6FEB] text-white'
                      : 'border border-slate-300 bg-white text-[#64748B]'
                  }`}
                >
                  {done ? <Check className="h-3 w-3" /> : idx + 1}
                </span>
                <span>{label}</span>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
};
