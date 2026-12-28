import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  Check,
  ChevronLeft,
  ChevronRight,
  Eye,
  RotateCcw,
  Sparkles,
  Volume2,
} from 'lucide-react';
import { ALPHABET_TRACE_ITEMS } from '../../data/alphabetTraceData';
import { TeacherContext, UseTeacherVoiceReturn } from '../../hooks/useTeacherVoice';
import { recordWatchSceneDone } from '../../utils/familySession';
import {
  FlatAppleIllustration,
  FlatButterflyIllustration,
  FlatFlowerIllustration,
  FlatFrogIllustration,
  FlatMoonIllustration,
  FlatWateringCanIllustration,
} from './BotanicalIllustrations';

interface ActivitySharedProps {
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

/* ============================================================================
   1. WATCH ACTIVITY — 5 Interactive Nature Story Scenes (No Autoplay)
   ============================================================================ */

interface WatchScene {
  id: string;
  title: string;
  prompt: string;
  successLine: string;
  hintLine: string;
  kind: 'apple' | 'butterfly' | 'watering-can' | 'frog' | 'moon';
}

const WATCH_SCENES: WatchScene[] = [
  {
    id: 'apple',
    title: 'Garden 1 of 5',
    prompt: 'Tap the green apple',
    successLine: 'Crunch! You found the crisp green apple in the tree.',
    hintLine: 'Look inside the green dashed circle on the branch.',
    kind: 'apple',
  },
  {
    id: 'butterfly',
    title: 'Garden 2 of 5',
    prompt: 'Tap the blue butterfly',
    successLine: 'Flutter, flutter! The blue butterfly says hello.',
    hintLine: 'Tap the fluttering blue wings inside the circle.',
    kind: 'butterfly',
  },
  {
    id: 'watering-can',
    title: 'Garden 3 of 5',
    prompt: 'Tap the watering can',
    successLine: 'Splash, splash! You watered the little garden seeds.',
    hintLine: 'Find the green watering can waiting in the circle.',
    kind: 'watering-can',
  },
  {
    id: 'frog',
    title: 'Garden 4 of 5',
    prompt: 'Tap the friendly frog',
    successLine: 'Ribbit! The little green frog hopped on the lily pad.',
    hintLine: 'Look for two bright frog eyes inside the green circle.',
    kind: 'frog',
  },
  {
    id: 'moon',
    title: 'Garden 5 of 5',
    prompt: 'Tap the bright moon',
    successLine: 'Goodnight stars! The crescent moon is shining softly.',
    hintLine: 'Tap the curved white moon in the starry sky.',
    kind: 'moon',
  },
];

export const WatchActivity: React.FC<ActivitySharedProps> = ({
  childName,
  autoSpeak,
  reduceMotion,
  voice,
  onBackHome,
  onEarnedSeed,
  onCelebrate,
  onContextChange,
}) => {
  const [sceneIdx, setSceneIdx] = useState(0);
  const [found, setFound] = useState(false);
  const [gentleHint, setGentleHint] = useState(false);

  const scene = WATCH_SCENES[sceneIdx];

  useEffect(() => {
    onContextChange({
      childName,
      activity: 'Interactive Video Story',
      detail: `${scene.title}: ${scene.prompt}`,
    });
    const intro = `${scene.prompt}, ${childName}. Look closely at the picture.`;
    if (autoSpeak) {
      void voice.speakText(intro);
    } else {
      voice.setLocalCaption(intro);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sceneIdx]);

  const handleTargetTap = () => {
    if (found) return;
    setFound(true);
    setGentleHint(false);
    recordWatchSceneDone(scene.id);
    onEarnedSeed();
    onCelebrate();
    if (autoSpeak) {
      void voice.speakText(scene.successLine);
    } else {
      voice.setLocalCaption(scene.successLine);
    }
  };

  const handleBackgroundTap = () => {
    if (found) return;
    setGentleHint(true);
    voice.setLocalCaption(scene.hintLine);
  };

  const handleNext = () => {
    setFound(false);
    setGentleHint(false);
    if (sceneIdx < WATCH_SCENES.length - 1) {
      setSceneIdx((i) => i + 1);
    } else {
      setSceneIdx(0);
    }
  };

  return (
    <div className="flex flex-col gap-4 rounded-[24px] border-2 border-[#C7DCFF] bg-white p-4 sm:p-6">
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-slate-200 bg-[#F5F8FC] px-3 text-sm font-bold text-[#10213F] transition-colors hover:border-[#1F6FEB] hover:bg-[#E3EEFF]"
        >
          <ArrowLeft className="h-4 w-4" />
          Home
        </button>

        <span className="rounded-full bg-[#E3F6EA] px-3 py-1.5 text-xs font-bold text-[#187A41] sm:text-sm">
          {scene.title}
        </span>
      </div>

      {/* Interactive Animated Story Stage */}
      <div
        onClick={handleBackgroundTap}
        className="relative flex min-h-[290px] w-full cursor-pointer flex-col items-center justify-between overflow-hidden rounded-2xl bg-[#0A2A66] p-4 select-none sm:min-h-[320px] sm:p-6"
      >
        <div className="text-xs font-medium tracking-wide text-[#B6CBEF]">
          {found ? 'You found it!' : 'Story paused · waiting for your gentle tap'}
        </div>

        <div className="relative my-4 flex items-center justify-center">
          {/* Gentle ambient clouds/leaves */}
          <motion.div
            animate={reduceMotion ? {} : { x: [-8, 8, -8] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute -left-28 top-6 h-12 w-20 rounded-full bg-[#187A41]/40"
          />
          <motion.div
            animate={reduceMotion ? {} : { x: [8, -8, 8] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute -right-28 bottom-4 h-10 w-24 rounded-full bg-[#1F6FEB]/35"
          />

          <motion.button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleTargetTap();
            }}
            animate={
              found && !reduceMotion
                ? { scale: [1, 1.12, 1.05], y: [0, -10, 0] }
                : !reduceMotion
                ? { y: [0, -6, 0] }
                : {}
            }
            transition={{
              duration: found ? 0.6 : 3.2,
              repeat: found ? 0 : Infinity,
              ease: 'easeInOut',
            }}
            aria-label={scene.prompt}
            className={`relative flex h-44 w-44 items-center justify-center rounded-full border-4 transition-colors ${
              found
                ? 'border-[#3BB873] bg-[#E3F6EA]/20'
                : gentleHint
                ? 'border-dashed border-[#E3F6EA] bg-white/15'
                : 'border-dashed border-[#3BB873] bg-white/5 hover:bg-white/10'
            }`}
          >
            {scene.kind === 'apple' && <FlatAppleIllustration size={108} />}
            {scene.kind === 'butterfly' && <FlatButterflyIllustration size={108} />}
            {scene.kind === 'watering-can' && <FlatWateringCanIllustration size={108} />}
            {scene.kind === 'frog' && <FlatFrogIllustration size={108} />}
            {scene.kind === 'moon' && <FlatMoonIllustration size={108} />}
          </motion.button>
        </div>

        <div className="w-full rounded-xl bg-[#10213F] px-4 py-3 text-center">
          <p className="text-base font-bold text-white sm:text-lg" style={{ fontFamily: 'var(--font-display)' }}>
            {found ? scene.successLine : scene.prompt}
          </p>
        </div>
      </div>

      {/* 2-Column Touch Action Footer */}
      <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
        <button
          type="button"
          onClick={() => void voice.speakText(found ? scene.successLine : scene.prompt)}
          className="flex min-h-[54px] items-center justify-center gap-2 rounded-2xl border-2 border-[#1F6FEB] bg-white px-3 text-xs font-bold text-[#0A2A66] transition-colors hover:bg-[#E3EEFF] sm:text-sm"
        >
          <Volume2 className="h-4 w-4 shrink-0 sm:h-5 sm:w-5" />
          <span>Hear prompt</span>
        </button>

        <button
          type="button"
          onClick={handleNext}
          className={`flex min-h-[54px] items-center justify-center gap-1.5 rounded-2xl px-3 text-xs font-bold text-white transition-colors sm:text-sm ${
            found ? 'bg-[#187A41] hover:bg-[#136234]' : 'bg-[#1F6FEB] hover:bg-[#0A2A66]'
          }`}
        >
          {found && <Check className="h-4 w-4 shrink-0" />}
          <span>{sceneIdx < WATCH_SCENES.length - 1 ? 'Next story' : 'Start again'}</span>
        </button>
      </div>
    </div>
  );
};

/* ============================================================================
   2. TRACE ACTIVITY — Full A–Z Alphabet Tracing + "Show Me How" Demo Guide
   ============================================================================ */

const TRACED_STORAGE_KEY = 'talent_farm_traced_letters_v1';

function loadTracedLetters(): string[] {
  try {
    const raw = window.localStorage.getItem(TRACED_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x) => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

export const TraceActivity: React.FC<ActivitySharedProps> = ({
  childName,
  autoSpeak,
  reduceMotion,
  voice,
  onBackHome,
  onEarnedSeed,
  onCelebrate,
  onContextChange,
}) => {
  const [itemIdx, setItemIdx] = useState(0);
  const [strokes, setStrokes] = useState<string[]>([]);
  const [activeStroke, setActiveStroke] = useState<string>('');
  const [visitedDots, setVisitedDots] = useState<number[]>([]);
  const [completed, setCompleted] = useState(false);
  const [demoStep, setDemoStep] = useState<number | null>(null);
  const [tracedLetters, setTracedLetters] = useState<string[]>(() =>
    typeof window !== 'undefined' ? loadTracedLetters() : []
  );

  const svgRef = useRef<SVGSVGElement | null>(null);
  const isDrawingRef = useRef(false);
  const completedRef = useRef(false);

  const item = ALPHABET_TRACE_ITEMS[itemIdx];

  useEffect(() => {
    completedRef.current = false;
    onContextChange({
      childName,
      activity: 'Alphabet Letter Tracing (A–Z)',
      detail: `Tracing letter ${item.label} for ${item.word}`,
    });
    const msg = `Let us trace ${item.label} for ${item.word}, ${childName}. ${item.tip}`;
    if (autoSpeak) {
      void voice.speakText(msg);
    } else {
      voice.setLocalCaption(msg);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [itemIdx]);

  // Animated "Show me how" demo stepping between waypoints
  useEffect(() => {
    if (demoStep === null) return;
    const timer = window.setTimeout(() => {
      if (demoStep < item.waypoints.length - 1) {
        setDemoStep(demoStep + 1);
      } else {
        setDemoStep(null);
      }
    }, 800);
    return () => window.clearTimeout(timer);
  }, [demoStep, item.waypoints.length]);

  const toSvgCoords = (clientX: number, clientY: number): { x: number; y: number } | null => {
    const svg = svgRef.current;
    if (!svg) return null;
    const rect = svg.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * 360;
    const y = ((clientY - rect.top) / rect.height) * 336;
    return { x, y };
  };

  const checkWaypoints = (pt: { x: number; y: number }) => {
    const newlyHit: number[] = [];
    for (const wp of item.waypoints) {
      const dist = Math.hypot(pt.x - wp.x, pt.y - wp.y);
      if (dist <= 44 && !visitedDots.includes(wp.n)) {
        newlyHit.push(wp.n);
      }
    }
    if (newlyHit.length === 0) return;

    const merged = Array.from(new Set([...visitedDots, ...newlyHit]));
    setVisitedDots(merged);

    if (merged.length === item.waypoints.length && !completedRef.current) {
      completedRef.current = true;
      setCompleted(true);
      setTracedLetters((prev) => {
        const next = prev.includes(item.label) ? prev : [...prev, item.label];
        try {
          window.localStorage.setItem(TRACED_STORAGE_KEY, JSON.stringify(next));
        } catch {
          // Ignore storage quota issues
        }
        return next;
      });
      onEarnedSeed();
      onCelebrate();
      const bravo = `Wonderful, ${childName}! You traced ${item.label} for ${item.word}!`;
      if (autoSpeak) {
        void voice.speakText(bravo);
      } else {
        voice.setLocalCaption(bravo);
      }
    }
  };

  const handlePointerDown = (e: React.PointerEvent<SVGSVGElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    const pt = toSvgCoords(e.clientX, e.clientY);
    if (!pt) return;
    setDemoStep(null);
    isDrawingRef.current = true;
    setActiveStroke(`M ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`);
    checkWaypoints(pt);
  };

  const handlePointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!isDrawingRef.current) return;
    const pt = toSvgCoords(e.clientX, e.clientY);
    if (!pt) return;
    setActiveStroke((prev) => `${prev} L ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`);
    checkWaypoints(pt);
  };

  const handlePointerUp = () => {
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;
    if (activeStroke) {
      setStrokes((prev) => [...prev, activeStroke]);
      setActiveStroke('');
    }
  };

  const handleReset = () => {
    setStrokes([]);
    setActiveStroke('');
    setVisitedDots([]);
    setCompleted(false);
    completedRef.current = false;
    voice.setLocalCaption(`Try tracing ${item.label} again! Start at dot 1.`);
  };

  const handleSelectItem = (idx: number) => {
    setStrokes([]);
    setActiveStroke('');
    setVisitedDots([]);
    setCompleted(false);
    completedRef.current = false;
    setDemoStep(null);
    setItemIdx(idx);
  };

  const activeDemoPoint = demoStep !== null ? item.waypoints[demoStep] : null;

  return (
    <div className="flex flex-col gap-4 rounded-[24px] border-2 border-[#C7DCFF] bg-white p-4 sm:p-6">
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
          <span className="rounded-full bg-[#E3F6EA] px-3 py-1 text-xs font-bold text-[#187A41]">
            {tracedLetters.length} / {ALPHABET_TRACE_ITEMS.length} traced
          </span>
          <span className="rounded-full bg-[#E3EEFF] px-3 py-1 text-xs font-bold text-[#0A2A66]">
            {itemIdx + 1} of {ALPHABET_TRACE_ITEMS.length}
          </span>
        </div>
      </div>

      {/* Full A–Z Alphabet Grid Switcher */}
      <div
        className="grid grid-cols-7 gap-1 rounded-2xl bg-[#F5F8FC] p-2 sm:grid-cols-9 sm:gap-1.5 sm:p-3"
        role="tablist"
        aria-label="Choose a letter from A to Z"
      >
        {ALPHABET_TRACE_ITEMS.map((entry, idx) => {
          const isCurrent = idx === itemIdx;
          const isDone = tracedLetters.includes(entry.label);
          return (
            <button
              key={entry.label}
              type="button"
              role="tab"
              aria-selected={isCurrent}
              aria-label={`Letter ${entry.label}${isDone ? ', completed' : ''}`}
              onClick={() => handleSelectItem(idx)}
              className={`relative flex h-9 w-full items-center justify-center rounded-lg text-sm font-bold transition-colors sm:h-10 sm:rounded-xl sm:text-base ${
                isCurrent
                  ? 'bg-[#1F6FEB] text-white'
                  : isDone
                  ? 'border border-[#B6E8CA] bg-[#E3F6EA] text-[#187A41] hover:bg-[#d2f0dd]'
                  : 'bg-white text-[#10213F] hover:bg-[#E3EEFF]'
              }`}
              style={{ fontFamily: 'var(--font-toddler)' }}
            >
              {entry.label}
            </button>
          );
        })}
      </div>

      <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-xl font-bold text-[#10213F] sm:text-2xl">
            Trace {item.label} · {item.word}
          </h2>
          <p className="mt-0.5 text-xs text-[#4A5B78] sm:text-sm">
            {completed
              ? `Great tracing! ${item.label} is for ${item.word}.`
              : item.tip}
          </p>
        </div>

        <div className="flex w-full shrink-0 items-center gap-2 sm:w-auto">
          <button
            type="button"
            onClick={() => void voice.speakText(`${item.label} is for ${item.word}. ${item.tip}`)}
            className="inline-flex h-10 flex-1 items-center justify-center gap-1.5 rounded-xl border border-[#C7DCFF] bg-white px-3 text-xs font-bold text-[#0A2A66] hover:bg-[#E3EEFF] sm:flex-none"
          >
            <Volume2 className="h-4 w-4 shrink-0" />
            Hear tip
          </button>

          <button
            type="button"
            onClick={() => {
              setDemoStep(0);
              voice.setLocalCaption(`Watch the blue dot move from 1 to ${item.waypoints.length}!`);
            }}
            className="inline-flex h-10 flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#E3EEFF] px-3 text-xs font-bold text-[#0A2A66] hover:bg-[#C7DCFF] sm:flex-none"
          >
            <Eye className="h-4 w-4 shrink-0" />
            Show me how
          </button>
        </div>
      </div>

      {/* Interactive Tracing Canvas */}
      <div className="mx-auto w-full max-w-[380px] rounded-[28px] bg-[#E3EEFF] p-4">
        <svg
          ref={svgRef}
          viewBox="0 0 360 336"
          className="w-full touch-none select-none cursor-crosshair"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          role="img"
          aria-label={`Trace letter ${item.label}`}
        >
          <path
            d={item.guidePath}
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="36"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {strokes.map((d, i) => (
            <path
              key={i}
              d={d}
              fill="none"
              stroke="#3BB873"
              strokeWidth="26"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          ))}
          {activeStroke && (
            <path
              d={activeStroke}
              fill="none"
              stroke="#3BB873"
              strokeWidth="26"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          )}

          {/* Waypoints */}
          {item.waypoints.map((wp) => {
            const hit = visitedDots.includes(wp.n);
            return (
              <g key={wp.n}>
                <circle cx={wp.x} cy={wp.y} r="19" fill={hit ? '#187A41' : '#0A2A66'} />
                <text
                  x={wp.x}
                  y={wp.y + 6}
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontFamily="var(--font-display)"
                  fontSize="16"
                  fontWeight="700"
                >
                  {hit ? '✓' : wp.n}
                </text>
              </g>
            );
          })}

          {/* Guided Blue Demo Dot */}
          {activeDemoPoint && !reduceMotion && (
            <motion.circle
              cx={activeDemoPoint.x}
              cy={activeDemoPoint.y}
              r="26"
              fill="#1F6FEB"
              opacity="0.45"
              animate={{ scale: [1, 1.25, 1] }}
              transition={{ duration: 0.7, repeat: Infinity }}
            />
          )}
        </svg>
      </div>

      {/* Action Row */}
      <div className="grid grid-cols-3 gap-2 sm:gap-3">
        <button
          type="button"
          onClick={() =>
            handleSelectItem(
              (itemIdx - 1 + ALPHABET_TRACE_ITEMS.length) % ALPHABET_TRACE_ITEMS.length
            )
          }
          className="flex min-h-[52px] items-center justify-center gap-1 rounded-2xl border-2 border-[#C7DCFF] bg-[#F5F8FC] px-2 text-xs font-bold text-[#0A2A66] transition-colors hover:bg-[#E3EEFF] sm:text-sm"
        >
          <ChevronLeft className="h-4 w-4 shrink-0" />
          <span>Prev</span>
        </button>

        <button
          type="button"
          onClick={handleReset}
          className="flex min-h-[52px] items-center justify-center gap-1.5 rounded-2xl border-2 border-[#1F6FEB] bg-white px-2 text-xs font-bold text-[#0A2A66] transition-colors hover:bg-[#E3EEFF] sm:text-sm"
        >
          <RotateCcw className="h-4 w-4 shrink-0" />
          <span>Again</span>
        </button>

        <button
          type="button"
          onClick={() => handleSelectItem((itemIdx + 1) % ALPHABET_TRACE_ITEMS.length)}
          className="flex min-h-[52px] items-center justify-center gap-1 rounded-2xl bg-[#187A41] px-2 text-xs font-bold text-white transition-colors hover:bg-[#136234] sm:text-sm"
        >
          {completed && <Check className="h-4 w-4 shrink-0" />}
          <span>Next</span>
          <ChevronRight className="h-4 w-4 shrink-0" />
        </button>
      </div>
    </div>
  );
};

/* ============================================================================
   3. COUNTING GARDEN — 6 Varied Garden Rounds (Flowers, Apples, Frogs, Butterflies)
   ============================================================================ */

interface CountingRound {
  count: number;
  choices: number[];
  noun: string;
  singular: string;
  itemKind: 'flower' | 'apple' | 'frog' | 'butterfly';
}

const COUNTING_ROUNDS: CountingRound[] = [
  { count: 3, choices: [2, 3, 4], noun: 'flowers', singular: 'flower', itemKind: 'flower' },
  { count: 2, choices: [1, 2, 3], noun: 'green apples', singular: 'apple', itemKind: 'apple' },
  { count: 4, choices: [3, 4, 5], noun: 'friendly frogs', singular: 'frog', itemKind: 'frog' },
  { count: 5, choices: [3, 4, 5], noun: 'butterflies', singular: 'butterfly', itemKind: 'butterfly' },
  { count: 4, choices: [2, 4, 6], noun: 'flowers', singular: 'flower', itemKind: 'flower' },
  { count: 6, choices: [4, 5, 6], noun: 'green apples', singular: 'apple', itemKind: 'apple' },
];

const NUMBER_WORDS = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six'];

export const CountingGardenActivity: React.FC<ActivitySharedProps> = ({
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
  const [roundIdx, setRoundIdx] = useState(0);
  const [tappedItems, setTappedItems] = useState<number[]>([]);
  const [answeredCorrect, setAnsweredCorrect] = useState(false);
  const [softGlowChoice, setSoftGlowChoice] = useState<number | null>(null);
  const [missCount, setMissCount] = useState(0);

  const round = COUNTING_ROUNDS[roundIdx];

  useEffect(() => {
    onContextChange({
      childName,
      activity: 'Counting Garden',
      detail: `Counting ${round.count} ${round.noun}`,
    });
    const prompt = `How many ${round.noun} do you see, ${childName}? Tap each one to count.`;
    if (autoSpeak) {
      void voice.speakText(prompt);
    } else {
      voice.setLocalCaption(prompt);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [roundIdx]);

  const handleItemTap = (idx: number) => {
    setTappedItems((prev) => {
      if (prev.includes(idx)) return prev;
      const next = [...prev, idx];
      const spokenNum = NUMBER_WORDS[next.length] || String(next.length);
      if (autoSpeak) {
        void voice.speakText(`${spokenNum}!`);
      } else {
        voice.setLocalCaption(`${spokenNum}! Keep tapping each ${round.singular} to count.`);
      }
      return next;
    });
  };

  const handleChoiceTap = (choice: number) => {
    if (answeredCorrect) return;
    if (choice === round.count) {
      setAnsweredCorrect(true);
      setSoftGlowChoice(null);
      setMissCount(0);
      onEarnedSeed();
      onCelebrate();
      const winText = `Yes! There are ${round.count} ${round.noun} in the garden!`;
      if (autoSpeak) {
        void voice.speakText(winText);
      } else {
        voice.setLocalCaption(winText);
      }
    } else {
      setSoftGlowChoice(choice);
      const nextMiss = missCount + 1;
      setMissCount(nextMiss);
      const hintText = `Good try! Tap each ${round.singular} slowly to count them together.`;
      if (autoSpeak) {
        void voice.speakText(hintText);
      } else {
        voice.setLocalCaption(hintText);
      }
    }
  };

  const handleNextRound = () => {
    setTappedItems([]);
    setAnsweredCorrect(false);
    setSoftGlowChoice(null);
    setMissCount(0);
    setRoundIdx((i) => (i + 1) % COUNTING_ROUNDS.length);
  };

  return (
    <div className="flex flex-col gap-5 rounded-[28px] border-2 border-[#C7DCFF] bg-white p-6 md:p-8">
      <div className="flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex min-h-[56px] items-center gap-2 rounded-[18px] border border-slate-200 bg-[#F5F8FC] px-4 text-base font-bold text-[#10213F] transition-colors hover:border-[#1F6FEB] hover:bg-[#E3EEFF]"
        >
          <ArrowLeft className="h-5 w-5" />
          Home
        </button>

        <span className="rounded-full bg-[#E3F6EA] px-4 py-2 text-sm font-bold text-[#187A41]">
          Round {roundIdx + 1} of {COUNTING_ROUNDS.length}
        </span>
      </div>

      <div className="text-center">
        <h2 className="text-3xl font-bold text-[#10213F]">How many {round.noun}?</h2>
        <p className="mt-1 text-base text-[#4A5B78]">
          Tap each {round.singular} to count, then tap the matching number.
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3 rounded-[28px] bg-[#E3EEFF] px-4 py-7">
        {Array.from({ length: round.count }).map((_, idx) => {
          const orderIdx = tappedItems.indexOf(idx);
          const isCounted = orderIdx >= 0;
          return (
            <motion.button
              key={idx}
              type="button"
              onClick={() => handleItemTap(idx)}
              animate={isCounted && !reduceMotion ? { y: [0, -8, 0] } : {}}
              transition={{ duration: 0.35 }}
              aria-label={`${round.singular} ${idx + 1}`}
              className={`relative flex min-h-[112px] min-w-[88px] items-center justify-center rounded-[24px] p-2.5 transition-colors ${
                isCounted ? 'bg-white ring-2 ring-[#187A41]' : 'bg-white/80 hover:bg-white'
              }`}
            >
              {round.itemKind === 'flower' && (
                <FlatFlowerIllustration
                  petalColor={idx % 2 === 1 ? '#3BB873' : '#1F6FEB'}
                  counted={isCounted}
                  indexNumber={isCounted ? orderIdx + 1 : undefined}
                />
              )}
              {round.itemKind === 'apple' && <FlatAppleIllustration size={76} />}
              {round.itemKind === 'frog' && <FlatFrogIllustration size={80} />}
              {round.itemKind === 'butterfly' && <FlatButterflyIllustration size={80} />}

              {round.itemKind !== 'flower' && isCounted && (
                <span
                  className="absolute -right-1.5 -top-1.5 flex h-8 w-8 items-center justify-center rounded-full bg-[#187A41] text-base font-bold text-white"
                  style={{ fontFamily: 'var(--font-toddler)' }}
                >
                  {orderIdx + 1}
                </span>
              )}
            </motion.button>
          );
        })}
      </div>

      {missCount >= 3 && !answeredCorrect && (
        <div className="flex flex-col items-center justify-between gap-3 rounded-[22px] bg-[#E3EEFF] p-4 sm:flex-row">
          <p className="text-base font-semibold text-[#10213F]">
            Would you like to take one calm breath together?
          </p>
          <button
            type="button"
            onClick={onOpenCalmDown}
            className="min-h-[52px] shrink-0 rounded-[16px] bg-[#187A41] px-5 text-base font-bold text-white hover:bg-[#136234]"
          >
            Take a breath
          </button>
        </div>
      )}

      <div className="grid grid-cols-3 gap-4">
        {round.choices.map((num) => {
          const isWinner = answeredCorrect && num === round.count;
          const isSoftGlow = softGlowChoice === num;
          return (
            <button
              key={num}
              type="button"
              onClick={() => handleChoiceTap(num)}
              className={`flex min-h-[92px] items-center justify-center rounded-[24px] border-3 text-4xl font-bold transition-colors ${
                isWinner
                  ? 'border-[#187A41] bg-[#E3F6EA] text-[#187A41]'
                  : isSoftGlow
                  ? 'border-[#B6CBEF] bg-[#E3EEFF] text-[#4A5B78]'
                  : 'border-[#1F6FEB] bg-white text-[#10213F] hover:bg-[#E3EEFF]'
              }`}
              style={{ fontFamily: 'var(--font-toddler)' }}
            >
              {num}
            </button>
          );
        })}
      </div>

      {answeredCorrect && (
        <button
          type="button"
          onClick={handleNextRound}
          className="flex min-h-[72px] w-full items-center justify-center gap-2 rounded-[22px] bg-[#187A41] px-6 text-xl font-bold text-white transition-colors hover:bg-[#136234]"
        >
          <Sparkles className="h-6 w-6" />
          Next garden
        </button>
      )}
    </div>
  );
};

/* ============================================================================
   4. PLAY & GUESS ACTIVITY — Shape Match & Teacher Picture Riddles
   ============================================================================ */

interface RiddleChallenge {
  id: string;
  badge: string;
  question: string;
  answerId: string;
  successLine: string;
  options: {
    id: string;
    label: string;
    visual: 'circle-green' | 'triangle-blue' | 'square-navy' | 'frog' | 'apple' | 'moon' | 'watering-can' | 'butterfly' | 'flower';
  }[];
}

const EXPLORE_CHALLENGES: RiddleChallenge[] = [
  {
    id: 'riddle-frog',
    badge: 'Teacher riddle',
    question: 'I sit on a lily pad and say ribbit! Who am I?',
    answerId: 'frog',
    successLine: 'Ribbit! Yes, it is the friendly green frog!',
    options: [
      { id: 'apple', label: 'Apple', visual: 'apple' },
      { id: 'frog', label: 'Frog', visual: 'frog' },
      { id: 'moon', label: 'Moon', visual: 'moon' },
    ],
  },
  {
    id: 'shape-circle',
    badge: 'Shape match',
    question: 'Can you tap the round green circle?',
    answerId: 'circle-green',
    successLine: 'Round and smooth! You found the green circle.',
    options: [
      { id: 'triangle-blue', label: 'Triangle', visual: 'triangle-blue' },
      { id: 'circle-green', label: 'Circle', visual: 'circle-green' },
      { id: 'square-navy', label: 'Square', visual: 'square-navy' },
    ],
  },
  {
    id: 'riddle-watering',
    badge: 'Teacher riddle',
    question: 'I pour cool water to help little seeds grow. What am I?',
    answerId: 'watering-can',
    successLine: 'Yes! The watering can helps our garden bloom.',
    options: [
      { id: 'watering-can', label: 'Watering can', visual: 'watering-can' },
      { id: 'butterfly', label: 'Butterfly', visual: 'butterfly' },
      { id: 'apple', label: 'Apple', visual: 'apple' },
    ],
  },
  {
    id: 'shape-triangle',
    badge: 'Shape match',
    question: 'Which blue shape has three pointy corners?',
    answerId: 'triangle-blue',
    successLine: 'One, two, three corners! That is the blue triangle.',
    options: [
      { id: 'circle-green', label: 'Circle', visual: 'circle-green' },
      { id: 'square-navy', label: 'Square', visual: 'square-navy' },
      { id: 'triangle-blue', label: 'Triangle', visual: 'triangle-blue' },
    ],
  },
  {
    id: 'riddle-moon',
    badge: 'Teacher riddle',
    question: 'I glow softly in the night sky when it is bedtime. What am I?',
    answerId: 'moon',
    successLine: 'Twinkle, twinkle! You found the peaceful moon.',
    options: [
      { id: 'flower', label: 'Flower', visual: 'flower' },
      { id: 'moon', label: 'Moon', visual: 'moon' },
      { id: 'frog', label: 'Frog', visual: 'frog' },
    ],
  },
];

const ExploreOptionVisual: React.FC<{
  visual: RiddleChallenge['options'][number]['visual'];
}> = ({ visual }) => {
  if (visual === 'circle-green') {
    return (
      <svg width="84" height="84" viewBox="0 0 84 84" aria-hidden="true">
        <circle cx="42" cy="42" r="34" fill="#3BB873" />
      </svg>
    );
  }
  if (visual === 'triangle-blue') {
    return (
      <svg width="84" height="84" viewBox="0 0 84 84" aria-hidden="true">
        <polygon points="42,10 76,72 8,72" fill="#1F6FEB" />
      </svg>
    );
  }
  if (visual === 'square-navy') {
    return (
      <svg width="84" height="84" viewBox="0 0 84 84" aria-hidden="true">
        <rect x="12" y="12" width="60" height="60" rx="12" fill="#0A2A66" />
      </svg>
    );
  }
  if (visual === 'frog') return <FlatFrogIllustration size={84} />;
  if (visual === 'apple') return <FlatAppleIllustration size={84} />;
  if (visual === 'butterfly') return <FlatButterflyIllustration size={84} />;
  if (visual === 'watering-can') return <FlatWateringCanIllustration size={84} />;
  if (visual === 'flower') return <FlatFlowerIllustration petalColor="#1F6FEB" />;
  return (
    <div className="flex h-[84px] w-[84px] items-center justify-center rounded-2xl bg-[#0A2A66]">
      <FlatMoonIllustration size={68} />
    </div>
  );
};

export const ExploreActivity: React.FC<ActivitySharedProps> = ({
  childName,
  autoSpeak,
  voice,
  onBackHome,
  onEarnedSeed,
  onCelebrate,
  onContextChange,
}) => {
  const [challengeIdx, setChallengeIdx] = useState(0);
  const [solved, setSolved] = useState(false);
  const [softGlowId, setSoftGlowId] = useState<string | null>(null);

  const challenge = EXPLORE_CHALLENGES[challengeIdx];

  useEffect(() => {
    onContextChange({
      childName,
      activity: 'Play & Guess',
      detail: challenge.question,
    });
    if (autoSpeak) {
      void voice.speakText(challenge.question);
    } else {
      voice.setLocalCaption(challenge.question);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [challengeIdx]);

  const handleOptionTap = (optId: string) => {
    if (solved) return;
    if (optId === challenge.answerId) {
      setSolved(true);
      setSoftGlowId(null);
      onEarnedSeed();
      onCelebrate();
      if (autoSpeak) {
        void voice.speakText(challenge.successLine);
      } else {
        voice.setLocalCaption(challenge.successLine);
      }
    } else {
      setSoftGlowId(optId);
      const tryAgain = 'Not quite that one! Listen to the clue and try another picture.';
      if (autoSpeak) {
        void voice.speakText(tryAgain);
      } else {
        voice.setLocalCaption(tryAgain);
      }
    }
  };

  const handleNext = () => {
    setSolved(false);
    setSoftGlowId(null);
    setChallengeIdx((i) => (i + 1) % EXPLORE_CHALLENGES.length);
  };

  return (
    <div className="flex flex-col gap-5 rounded-[28px] border-2 border-[#C7DCFF] bg-white p-6 md:p-8">
      <div className="flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex min-h-[56px] items-center gap-2 rounded-[18px] border border-slate-200 bg-[#F5F8FC] px-4 text-base font-bold text-[#10213F] transition-colors hover:border-[#1F6FEB] hover:bg-[#E3EEFF]"
        >
          <ArrowLeft className="h-5 w-5" />
          Home
        </button>

        <span className="rounded-full bg-[#E3EEFF] px-4 py-2 text-sm font-bold text-[#0A2A66]">
          {challenge.badge} · {challengeIdx + 1} of {EXPLORE_CHALLENGES.length}
        </span>
      </div>

      {/* Question Card */}
      <div className="rounded-[24px] bg-[#E3EEFF] p-6 text-center">
        <h2 className="text-2xl font-bold text-[#10213F] md:text-3xl">{challenge.question}</h2>
      </div>

      {/* 3 Big Tactile Choices */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {challenge.options.map((opt) => {
          const isWinner = solved && opt.id === challenge.answerId;
          const isSoftGlow = softGlowId === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => handleOptionTap(opt.id)}
              className={`flex min-h-[168px] flex-col items-center justify-center gap-3 rounded-[24px] border-3 p-4 transition-colors ${
                isWinner
                  ? 'border-[#187A41] bg-[#E3F6EA]'
                  : isSoftGlow
                  ? 'border-[#B6CBEF] bg-[#E3EEFF]'
                  : 'border-[#1F6FEB] bg-white hover:bg-[#F5F8FC]'
              }`}
            >
              <ExploreOptionVisual visual={opt.visual} />
              <span className="text-lg font-bold text-[#10213F]">{opt.label}</span>
            </button>
          );
        })}
      </div>

      {/* Action Footer */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <button
          type="button"
          onClick={() => void voice.speakText(solved ? challenge.successLine : challenge.question)}
          className="flex min-h-[72px] items-center justify-center gap-3 rounded-[22px] border-2 border-[#1F6FEB] bg-white px-5 text-lg font-bold text-[#0A2A66] transition-colors hover:bg-[#E3EEFF]"
        >
          <Volume2 className="h-6 w-6" />
          Hear question
        </button>

        <button
          type="button"
          onClick={handleNext}
          className={`flex min-h-[72px] items-center justify-center gap-2 rounded-[22px] px-6 text-lg font-bold text-white transition-colors ${
            solved ? 'bg-[#187A41] hover:bg-[#136234]' : 'bg-[#0A2A66] hover:bg-[#1F6FEB]'
          }`}
        >
          {solved && <Check className="h-6 w-6" />}
          Next riddle
        </button>
      </div>
    </div>
  );
};

/* ============================================================================
   5. CALM-DOWN BREATHING TOOL (Offered Gently, Never Forced)
   ============================================================================ */

export const CalmDownOverlay: React.FC<{
  reduceMotion: boolean;
  voice: UseTeacherVoiceReturn;
  onClose: () => void;
}> = ({ reduceMotion, voice, onClose }) => {
  const [inhale, setInhale] = useState(true);

  useEffect(() => {
    if (reduceMotion) return;
    const timer = window.setInterval(() => {
      setInhale((prev) => !prev);
    }, 3800);
    return () => window.clearInterval(timer);
  }, [reduceMotion]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#E3EEFF] p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Calm-down breathing tool"
    >
      <div className="flex w-full max-w-lg flex-col items-center rounded-[32px] border-2 border-[#C7DCFF] bg-white p-8 text-center">
        <p className="text-sm font-medium text-[#4A5B78]">Calm-down space</p>

        <div className="relative my-8 flex h-56 w-56 items-center justify-center">
          <div
            className={`absolute inset-0 rounded-full bg-[#E3F6EA] transition-transform ease-in-out ${
              reduceMotion ? 'scale-100' : inhale ? 'scale-105 duration-[3600ms]' : 'scale-90 duration-[3600ms]'
            }`}
          />
          <div
            className={`absolute h-40 w-40 rounded-full bg-[#BDE8CD] transition-transform ease-in-out ${
              reduceMotion ? 'scale-100' : inhale ? 'scale-110 duration-[3600ms]' : 'scale-85 duration-[3600ms]'
            }`}
          />
          <div
            className={`relative h-24 w-24 rounded-full bg-[#3BB873] transition-transform ease-in-out ${
              reduceMotion ? 'scale-100' : inhale ? 'scale-115 duration-[3600ms]' : 'scale-90 duration-[3600ms]'
            }`}
          />
        </div>

        <h2 className="text-3xl font-bold text-[#10213F]">
          {reduceMotion ? 'Breathe in… and out' : inhale ? 'Breathe in slowly…' : 'And breathe out…'}
        </h2>

        <div className="mt-8 flex w-full flex-col gap-3">
          <button
            type="button"
            onClick={() =>
              void voice.speakText(
                'Breathe in slowly like smelling a flower. Now breathe out gently like blowing a leaf.',
                'Very slow, soothing, soft preschool teacher calming voice'
              )
            }
            className="flex min-h-[64px] w-full items-center justify-center gap-2 rounded-[20px] border-2 border-[#1F6FEB] bg-white px-5 text-lg font-bold text-[#0A2A66] hover:bg-[#E3EEFF]"
          >
            <Volume2 className="h-5 w-5" />
            Hear calm breathing voice
          </button>

          <button
            type="button"
            onClick={onClose}
            className="flex min-h-[72px] w-full items-center justify-center rounded-[22px] bg-[#187A41] px-6 text-xl font-bold text-white hover:bg-[#136234]"
          >
            I am ready
          </button>
        </div>
      </div>
    </div>
  );
};
