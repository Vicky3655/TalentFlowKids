import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Check, Eye, RotateCcw, Sparkles } from 'lucide-react';
import { TeacherContext, UseTeacherVoiceReturn } from '../../hooks/useTeacherVoice';
import { recordCountingSheetDone } from '../../utils/familySession';
import { CountingSprite, CountingSpriteKind } from './CountingIllustrations';

interface CountingWorksheetProps {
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

interface NumberGuide {
  /** Dashed guide SVG paths inside 140x132 viewBox */
  guidePaths: string[];
  /** Checkpoints to hit while tracing the numeral */
  waypoints: { n: number; x: number; y: number }[];
}

const NUMBER_GUIDES: Record<number, NumberGuide> = {
  1: {
    guidePaths: ['M70 22 V110'],
    waypoints: [
      { n: 1, x: 70, y: 28 },
      { n: 2, x: 70, y: 104 },
    ],
  },
  2: {
    guidePaths: ['M44 42 C44 20, 96 20, 96 44 C96 66, 44 82, 42 108 H98'],
    waypoints: [
      { n: 1, x: 46, y: 40 },
      { n: 2, x: 94, y: 46 },
      { n: 3, x: 94, y: 108 },
    ],
  },
  3: {
    guidePaths: [
      'M45 32 C56 18, 94 20, 94 42 C94 58, 72 64, 58 64 C78 64, 96 74, 96 90 C96 112, 54 114, 44 98',
    ],
    waypoints: [
      { n: 1, x: 48, y: 30 },
      { n: 2, x: 64, y: 64 },
      { n: 3, x: 48, y: 100 },
    ],
  },
  4: {
    guidePaths: ['M46 24 V74 H98', 'M84 24 V110'],
    waypoints: [
      { n: 1, x: 46, y: 28 },
      { n: 2, x: 94, y: 74 },
      { n: 3, x: 84, y: 106 },
    ],
  },
  5: {
    guidePaths: [
      'M94 24 H48 V62 C58 54, 96 56, 96 84 C96 108, 60 112, 44 98',
    ],
    waypoints: [
      { n: 1, x: 92, y: 24 },
      { n: 2, x: 48, y: 58 },
      { n: 3, x: 48, y: 100 },
    ],
  },
};

interface WorksheetRowSpec {
  id: string;
  count: number;
  kind: CountingSpriteKind;
  noun: string;
  singular: string;
}

interface WorksheetSet {
  id: string;
  tabLabel: string;
  title: string;
  instruction: string;
  rows: WorksheetRowSpec[];
}

const WORKSHEET_SETS: WorksheetSet[] = [
  {
    id: 'fish-pond',
    tabLabel: 'Colorful Fish (1–4)',
    title: 'Counting Fish',
    instruction: 'Count each colorful fish group, then trace the number in the green box.',
    rows: [
      { id: 'fish-1', count: 1, kind: 'fish-gold', noun: 'yellow goldfish', singular: 'yellow goldfish' },
      { id: 'fish-2', count: 2, kind: 'fish-koi', noun: 'spotted koi fish', singular: 'koi fish' },
      { id: 'fish-3', count: 3, kind: 'fish-orange', noun: 'orange fish', singular: 'orange fish' },
      { id: 'fish-4', count: 4, kind: 'fish-striped', noun: 'striped fish', singular: 'striped fish' },
    ],
  },
  {
    id: 'garden-animals',
    tabLabel: 'Garden Animals (1–4)',
    title: 'Counting Garden Animals',
    instruction: 'Tap the bunnies, ducklings, ladybugs, and frogs to count, then trace each number.',
    rows: [
      { id: 'ani-1', count: 1, kind: 'bunny-brown', noun: 'brown bunny', singular: 'bunny' },
      { id: 'ani-2', count: 2, kind: 'duck-yellow', noun: 'yellow ducklings', singular: 'duckling' },
      { id: 'ani-3', count: 3, kind: 'ladybug-red', noun: 'red ladybugs', singular: 'ladybug' },
      { id: 'ani-4', count: 4, kind: 'frog-green', noun: 'green frogs', singular: 'frog' },
    ],
  },
  {
    id: 'bright-objects',
    tabLabel: 'Bright Objects (1–4)',
    title: 'Counting Bright Objects',
    instruction: 'Count the sailboats, apples, stars, and balloons, then write each number.',
    rows: [
      { id: 'obj-1', count: 1, kind: 'boat-navy', noun: 'blue sailboat', singular: 'sailboat' },
      { id: 'obj-2', count: 2, kind: 'apple-red', noun: 'red apples', singular: 'red apple' },
      { id: 'obj-3', count: 3, kind: 'star-gold', noun: 'golden stars', singular: 'star' },
      { id: 'obj-4', count: 4, kind: 'balloon-coral', noun: 'orange balloons', singular: 'balloon' },
    ],
  },
  {
    id: 'colors-treats',
    tabLabel: 'Colors & Treats (2–5)',
    title: 'Counting Colors & Friends',
    instruction: 'Count the bees, pink cupcakes, purple crayons, and blue butterflies up to 5!',
    rows: [
      { id: 'mix-2', count: 2, kind: 'bee-gold', noun: 'yellow bees', singular: 'bee' },
      { id: 'mix-3', count: 3, kind: 'cupcake-pink', noun: 'pink cupcakes', singular: 'cupcake' },
      { id: 'mix-4', count: 4, kind: 'crayon-purple', noun: 'purple crayons', singular: 'crayon' },
      { id: 'mix-5', count: 5, kind: 'butterfly-blue', noun: 'blue butterflies', singular: 'butterfly' },
    ],
  },
];

const NUMBER_WORDS = ['', 'One', 'Two', 'Three', 'Four', 'Five'];

interface NumberTraceBoxProps {
  targetNumber: number;
  noun: string;
  completed: boolean;
  reduceMotion: boolean;
  onComplete: () => void;
  onShowDemoVoice: () => void;
}

const NumberTraceBox: React.FC<NumberTraceBoxProps> = ({
  targetNumber,
  noun,
  completed,
  reduceMotion,
  onComplete,
  onShowDemoVoice,
}) => {
  const guide = NUMBER_GUIDES[targetNumber];
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [strokes, setStrokes] = useState<string[]>([]);
  const [activeStroke, setActiveStroke] = useState<string | null>(null);
  const [visitedDots, setVisitedDots] = useState<number[]>([]);
  const [demoIndex, setDemoIndex] = useState<number | null>(null);
  const drawingRef = useRef(false);

  // Reset drawing when target number or row resets
  useEffect(() => {
    setStrokes([]);
    setActiveStroke(null);
    setVisitedDots([]);
    setDemoIndex(null);
    drawingRef.current = false;
  }, [targetNumber, noun]);

  useEffect(() => {
    if (demoIndex === null) return;
    const timer = window.setTimeout(() => {
      if (demoIndex + 1 < guide.waypoints.length) {
        setDemoIndex(demoIndex + 1);
      } else {
        setDemoIndex(null);
      }
    }, 800);
    return () => window.clearTimeout(timer);
  }, [demoIndex, guide.waypoints.length]);

  const toLocalPoint = (clientX: number, clientY: number) => {
    const svg = svgRef.current;
    if (!svg) return { x: 0, y: 0 };
    const rect = svg.getBoundingClientRect();
    return {
      x: ((clientX - rect.left) / rect.width) * 140,
      y: ((clientY - rect.top) / rect.height) * 132,
    };
  };

  const checkHits = (pt: { x: number; y: number }) => {
    setVisitedDots((prev) => {
      let updated = prev;
      for (const wp of guide.waypoints) {
        const dist = Math.hypot(pt.x - wp.x, pt.y - wp.y);
        if (dist <= 30 && !updated.includes(wp.n)) {
          updated = [...updated, wp.n];
        }
      }
      if (updated.length >= guide.waypoints.length && !completed) {
        window.setTimeout(() => onComplete(), 120);
      }
      return updated;
    });
  };

  const handlePointerDown = (e: React.PointerEvent<SVGSVGElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    drawingRef.current = true;
    const pt = toLocalPoint(e.clientX, e.clientY);
    setActiveStroke(`M ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`);
    checkHits(pt);
  };

  const handlePointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!drawingRef.current) return;
    const pt = toLocalPoint(e.clientX, e.clientY);
    setActiveStroke((prev) =>
      prev ? `${prev} L ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}` : null
    );
    checkHits(pt);
  };

  const handlePointerUp = () => {
    if (!drawingRef.current) return;
    drawingRef.current = false;
    if (activeStroke) {
      setStrokes((prev) => [...prev, activeStroke]);
    }
    setActiveStroke(null);
  };

  const handleClear = () => {
    setStrokes([]);
    setActiveStroke(null);
    setVisitedDots([]);
  };

  const activeDemoPoint = demoIndex !== null ? guide.waypoints[demoIndex] : null;

  return (
    <div className="flex flex-col items-center gap-2">
      <div
        className={`relative h-[132px] w-[140px] rounded-[20px] border-3 border-dashed transition-colors ${
          completed
            ? 'border-[#187A41] bg-[#E3F6EA]'
            : 'border-[#187A41] bg-white hover:bg-[#F5F8FC]'
        }`}
      >
        <svg
          ref={svgRef}
          viewBox="0 0 140 132"
          className="h-full w-full touch-none select-none cursor-crosshair"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          role="img"
          aria-label={`Trace the number ${targetNumber} for ${noun}`}
        >
          {/* Dashed worksheet number guide (like K5 worksheet) */}
          {guide.guidePaths.map((d, idx) => (
            <path
              key={idx}
              d={d}
              fill="none"
              stroke={completed ? '#86EFAC' : '#94A3B8'}
              strokeWidth="8"
              strokeDasharray="10 9"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          ))}

          {/* Child's green crayon strokes */}
          {strokes.map((d, i) => (
            <path
              key={i}
              d={d}
              fill="none"
              stroke="#187A41"
              strokeWidth="12"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          ))}
          {activeStroke && (
            <path
              d={activeStroke}
              fill="none"
              stroke="#3BB873"
              strokeWidth="12"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          )}

          {/* Small start dot helper */}
          {!completed && (
            <circle
              cx={guide.waypoints[0].x}
              cy={guide.waypoints[0].y}
              r="7"
              fill={visitedDots.includes(1) ? '#187A41' : '#1F6FEB'}
            />
          )}

          {/* Animated guide pulse when "Show me" is tapped */}
          {activeDemoPoint && !reduceMotion && (
            <motion.circle
              cx={activeDemoPoint.x}
              cy={activeDemoPoint.y}
              r="14"
              fill="#1F6FEB"
              opacity="0.55"
              animate={{ scale: [1, 1.35, 1] }}
              transition={{ duration: 0.6, repeat: Infinity }}
            />
          )}
        </svg>

        {completed && (
          <span
            className="absolute -top-2.5 -right-2.5 flex h-8 w-8 items-center justify-center rounded-full bg-[#187A41] text-white shadow-xs"
            aria-label={`Number ${targetNumber} complete`}
          >
            <Check className="h-5 w-5" />
          </span>
        )}
      </div>

      <div className="flex items-center gap-1.5">
        <button
          type="button"
          onClick={() => {
            setDemoIndex(0);
            onShowDemoVoice();
          }}
          className="inline-flex min-h-[34px] items-center gap-1 rounded-xl border border-[#C7DCFF] bg-[#F5F8FC] px-2.5 text-xs font-bold text-[#0A2A66] hover:bg-[#E3EEFF]"
        >
          <Eye className="h-3.5 w-3.5 text-[#1F6FEB]" />
          Show
        </button>
        <button
          type="button"
          onClick={handleClear}
          aria-label={`Clear number ${targetNumber}`}
          className="inline-flex min-h-[34px] items-center gap-1 rounded-xl border border-slate-200 bg-white px-2.5 text-xs font-bold text-[#4A5B78] hover:bg-[#F5F8FC]"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Clear
        </button>
      </div>
    </div>
  );
};

export const CountingWorksheetActivity: React.FC<CountingWorksheetProps> = ({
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
  const [setIdx, setSetIdx] = useState(0);
  const [tappedByRow, setTappedByRow] = useState<Record<string, number[]>>({});
  const [completedRows, setCompletedRows] = useState<Record<string, boolean>>({});

  const activeSet = WORKSHEET_SETS[setIdx];
  const allRowsDone = activeSet.rows.every((r) => completedRows[r.id]);

  useEffect(() => {
    setTappedByRow({});
    setCompletedRows({});
    onContextChange({
      childName,
      activity: `Count & Write Worksheet: ${activeSet.title}`,
      detail: activeSet.instruction,
    });
    const intro = `${activeSet.title}! ${activeSet.instruction}`;
    if (autoSpeak) {
      void voice.speakText(intro);
    } else {
      voice.setLocalCaption(intro);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [setIdx]);

  const handleSpriteTap = (row: WorksheetRowSpec, spriteIdx: number) => {
    const existing = tappedByRow[row.id] || [];
    if (existing.includes(spriteIdx)) return;
    const next = [...existing, spriteIdx];
    setTappedByRow((prev) => ({ ...prev, [row.id]: next }));

    const spokenNum = NUMBER_WORDS[next.length] || String(next.length);
    const doneCounting = next.length === row.count;
    const msg = doneCounting
      ? `${spokenNum}! There ${row.count === 1 ? 'is' : 'are'} ${row.count} ${row.noun}. Now trace the number ${row.count} in the green dashed box!`
      : `${spokenNum}!`;

    if (autoSpeak || doneCounting) {
      void voice.speakText(msg);
    } else {
      voice.setLocalCaption(msg);
    }
  };

  const handleRowCompleted = (row: WorksheetRowSpec) => {
    if (completedRows[row.id]) return;
    setCompletedRows((prev) => {
      const updated = { ...prev, [row.id]: true };
      const countDone = activeSet.rows.filter((r) => updated[r.id]).length;
      onCelebrate();
      if (countDone === activeSet.rows.length) {
        recordCountingSheetDone(activeSet.id);
        onEarnedSeed();
      }
      return updated;
    });
    const praise = `Great job, ${childName}! You counted ${row.count} ${row.noun} and traced the number ${row.count}!`;
    if (autoSpeak) {
      void voice.speakText(praise);
    } else {
      voice.setLocalCaption(praise);
    }
  };

  const handleNextWorksheet = () => {
    setSetIdx((prev) => (prev + 1) % WORKSHEET_SETS.length);
  };

  return (
    <section className="flex flex-col gap-4 rounded-[24px] border-2 border-[#C7DCFF] bg-white p-4 sm:p-6">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-[#C7DCFF] bg-[#F5F8FC] px-3 text-sm font-bold text-[#0A2A66] hover:bg-[#E3EEFF]"
        >
          <ArrowLeft className="h-4 w-4" />
          Home
        </button>

        <div className="text-right">
          <p className="text-[11px] font-bold uppercase tracking-wide text-[#187A41]">
            Count &amp; Trace Worksheet
          </p>
          <h2
            className="text-lg font-bold text-[#10213F] sm:text-xl"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {activeSet.title}
          </h2>
        </div>
      </div>

      {/* Theme Switcher Grid (2x2 on mobile/tablet for even alignment) */}
      <div className="grid grid-cols-2 gap-2" role="tablist" aria-label="Counting themes">
        {WORKSHEET_SETS.map((ws, idx) => {
          const active = idx === setIdx;
          return (
            <button
              key={ws.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSetIdx(idx)}
              className={`min-h-[40px] rounded-xl px-2.5 py-1.5 text-xs font-bold transition-colors ${
                active
                  ? 'bg-[#1F6FEB] text-white'
                  : 'border border-[#C7DCFF] bg-[#F5F8FC] text-[#10213F] hover:bg-[#E3EEFF]'
              }`}
            >
              {ws.tabLabel}
            </button>
          );
        })}
      </div>

      {/* Worksheet Instruction Prompt */}
      <div className="border-b-2 border-[#1F6FEB] pb-2.5">
        <p className="text-sm font-bold text-[#10213F] sm:text-base">
          Count the pictures. Trace the number in the green box.
        </p>
      </div>

      {/* Worksheet Rows (Left: Animals/Objects to Tap & Count · Right: Dashed Green Number Box) */}
      <div className="space-y-4">
        {activeSet.rows.map((row) => {
          const tapped = tappedByRow[row.id] || [];
          const isRowDone = Boolean(completedRows[row.id]);
          return (
            <div
              key={row.id}
              className={`flex flex-col items-center justify-between gap-4 rounded-[24px] border-2 p-4 sm:flex-row ${
                isRowDone
                  ? 'border-[#187A41] bg-[#F0FDF4]'
                  : 'border-[#E3EEFF] bg-[#F8FAFC]'
              }`}
            >
              {/* Left Zone: Colorful Animals / Objects */}
              <div className="flex flex-1 flex-col items-center sm:items-start">
                <div className="flex flex-wrap items-center justify-center gap-2.5 sm:justify-start">
                  {Array.from({ length: row.count }).map((_, spriteIdx) => {
                    const orderIdx = tapped.indexOf(spriteIdx);
                    const isCounted = orderIdx >= 0;
                    return (
                      <motion.button
                        key={spriteIdx}
                        type="button"
                        onClick={() => handleSpriteTap(row, spriteIdx)}
                        animate={isCounted && !reduceMotion ? { y: [0, -6, 0] } : {}}
                        transition={{ duration: 0.3 }}
                        aria-label={`${row.singular} ${spriteIdx + 1}`}
                        className={`relative flex min-h-[76px] min-w-[76px] items-center justify-center rounded-2xl border-2 p-1.5 transition-colors ${
                          isCounted
                            ? 'border-[#187A41] bg-white'
                            : 'border-transparent bg-white/85 hover:border-[#C7DCFF] hover:bg-white'
                        }`}
                      >
                        <CountingSprite kind={row.kind} size={64} />
                        {isCounted && (
                          <span
                            className="absolute -top-2 -right-2 flex h-7 w-7 items-center justify-center rounded-full bg-[#187A41] text-sm font-bold text-white"
                            style={{ fontFamily: 'var(--font-toddler)' }}
                          >
                            {orderIdx + 1}
                          </span>
                        )}
                      </motion.button>
                    );
                  })}
                </div>
                <p className="mt-2 text-xs font-semibold text-[#4A5B78]">
                  Tap each {row.singular} ({tapped.length}/{row.count} counted)
                </p>
              </div>

              {/* Right Zone: Dashed Green Box with Dashed Number Guide */}
              <div className="shrink-0">
                <NumberTraceBox
                  targetNumber={row.count}
                  noun={row.noun}
                  completed={isRowDone}
                  reduceMotion={reduceMotion}
                  onComplete={() => handleRowCompleted(row)}
                  onShowDemoVoice={() => {
                    const tip = `Watch the blue dot to trace the number ${row.count} for ${row.noun}!`;
                    if (autoSpeak) {
                      void voice.speakText(tip);
                    } else {
                      voice.setLocalCaption(tip);
                    }
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <button
          type="button"
          onClick={handleNextWorksheet}
          className={`inline-flex min-h-[58px] items-center gap-2 rounded-2xl px-6 text-lg font-bold text-white transition-colors ${
            allRowsDone
              ? 'bg-[#187A41] hover:bg-[#136033]'
              : 'bg-[#1F6FEB] hover:bg-[#0A2A66]'
          }`}
        >
          <Sparkles className="h-5 w-5" />
          {allRowsDone ? 'Next counting sheet!' : 'Try another sheet'}
        </button>

        <button
          type="button"
          onClick={onOpenCalmDown}
          className="min-h-[48px] rounded-2xl border border-[#C7DCFF] bg-white px-4 text-sm font-bold text-[#4A5B78] hover:bg-[#F5F8FC]"
        >
          Need a calm breath?
        </button>
      </div>
    </section>
  );
};
