import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  HelpCircle,
  Home,
  LogOut,
  Play,
  Wind,
} from 'lucide-react';
import { NurseryRhymeCard } from '../../data/nurseryRhymesBook';
import { TeacherContext, useTeacherVoice } from '../../hooks/useTeacherVoice';
import {
  FamilyAccount,
  loadLearningStats,
  saveGardenSeeds,
} from '../../utils/familySession';
import { recordDailyVisit } from '../../utils/riddleStreakEngine';
import { TalentFarmLogo } from '../TalentFarmLogo';
import {
  FlatFrogIllustration,
  MeadowPlantIcon,
  SeedlingAvatar,
} from './BotanicalIllustrations';
import { CountingSprite } from './CountingIllustrations';
import { CountingWorksheetActivity } from './CountingWorksheetActivity';
import {
  CornerParentGear,
  ParentGateModal,
  ToddlerParentSettings,
} from './ParentGateFlow';
import { ProgressDashboard, ProgressTargetActivity } from './ProgressDashboard';
import { RhymesActivity } from './RhymesActivity';
import { RHYME_GENERATED_IMAGES } from './RhymePictureCard';
import { RiddleGameActivity } from './RiddleGameActivity';
import { TeacherVoiceCard } from './TeacherVoiceCard';
import {
  CalmDownOverlay,
  TraceActivity,
  WatchActivity,
} from './ToddlerActivities';

export type ToddlerScreen =
  | 'home'
  | 'progress'
  | 'rhymes'
  | 'watch'
  | 'trace'
  | 'counting'
  | 'explore';

interface ToddlerAppProps {
  account: FamilyAccount;
  initialScreen?: 'home' | 'progress';
  onRequestProgress: () => void;
  onUpdateAccountSettings: (next: ToddlerParentSettings) => void;
  onSignOut: () => void;
  onOpenDesignSystem: () => void;
}

const MEADOW_LABELS = [
  'Tiny Sprout',
  'Two Leaves',
  'Blue Flower',
  'Green Clover',
  'Apple Tree',
];

export const ToddlerApp: React.FC<ToddlerAppProps> = ({
  account,
  initialScreen = 'home',
  onUpdateAccountSettings,
  onSignOut,
  onOpenDesignSystem,
}) => {
  const [settings, setSettings] = useState<ToddlerParentSettings>({
    childName: account.childName,
    dailyLimitMinutes: account.dailyLimitMinutes,
    autoSpeak: account.autoSpeak,
    reduceMotion: account.reduceMotion,
    dyslexiaFont: account.dyslexiaFont,
  });

  const [screen, setScreen] = useState<ToddlerScreen>(initialScreen);
  const [activeRhymeCard, setActiveRhymeCard] = useState<NurseryRhymeCard | null>(null);
  const [gardenSeeds, setGardenSeeds] = useState(() => loadLearningStats().gardenSeeds);
  const [celebrating, setCelebrating] = useState(false);
  const [calmDownOpen, setCalmDownOpen] = useState(false);
  const [parentGateOpen, setParentGateOpen] = useState(false);
  const celebrateTimerRef = useRef<number | null>(null);

  useEffect(() => {
    setScreen(initialScreen);
  }, [initialScreen]);

  useEffect(() => {
    setSettings({
      childName: account.childName,
      dailyLimitMinutes: account.dailyLimitMinutes,
      autoSpeak: account.autoSpeak,
      reduceMotion: account.reduceMotion,
      dyslexiaFont: account.dyslexiaFont,
    });
  }, [account]);

  useEffect(() => {
    recordDailyVisit();
  }, []);

  const [context, setContext] = useState<TeacherContext>({
    childName: account.childName,
    activity: 'Toddler Home',
    detail: 'Choosing Rhymes & Songs, Watch, Trace, Count, or Play & Guess',
  });

  const voice = useTeacherVoice(
    `Hello ${settings.childName}! I am Ms. Clover. Would you like to sing from our 57 circle time rhymes, watch a story, trace, or count?`
  );

  const triggerCelebrate = () => {
    setCelebrating(true);
    if (celebrateTimerRef.current !== null) {
      window.clearTimeout(celebrateTimerRef.current);
    }
    celebrateTimerRef.current = window.setTimeout(() => {
      setCelebrating(false);
    }, 1800);
  };

  const earnedSeed = () => {
    setGardenSeeds((s) => {
      const next = s < 5 ? s + 1 : 5;
      saveGardenSeeds(next);
      return next;
    });
  };

  const handleTapTeacher = () => {
    triggerCelebrate();
    const greeting = `Hi ${settings.childName}! I am right here walking in the garden with you. What shall we explore next?`;
    void voice.speakText(greeting);
  };

  const handleTapMeadowPlant = (stage: number, grown: boolean) => {
    if (!grown) {
      voice.setLocalCaption('Complete an activity to sprout this little seed!');
      return;
    }
    triggerCelebrate();
    const label = MEADOW_LABELS[stage - 1] || 'Garden Plant';
    const line = `Look at your ${label}, ${settings.childName}! Your garden is growing so nicely.`;
    if (settings.autoSpeak) {
      void voice.speakText(line);
    } else {
      voice.setLocalCaption(line);
    }
  };

  const quickPrompts = useMemo(() => {
    if (screen === 'rhymes') {
      if (activeRhymeCard) {
        return [
          {
            label: `Act out "${activeRhymeCard.title}"`,
            prompt: `Guide ${settings.childName} step-by-step in 2 short sentences on how to do the hand fingerplay or body movements for "${activeRhymeCard.title}".`,
          },
          {
            label: 'Ask me a rhyme question',
            prompt: `Ask ${settings.childName} one warm, playful toddler question about "${activeRhymeCard.title}" to check what happened in the rhyme.`,
          },
        ];
      }
      return [
        {
          label: 'Sing Twinkle Twinkle with music',
          prompt: '',
          onSelect: () => {
            triggerCelebrate();
            void voice.singWithMusic(
              'Twinkle, twinkle, little star, how I wonder what you are! Up above the world so high, like a diamond in the sky.',
              'twinkle'
            );
          },
        },
        {
          label: 'Pick a favorite rhyme for me',
          prompt: `Suggest one fun nursery rhyme or fingerplay from our 57-card circle time book for ${settings.childName} to try right now.`,
        },
      ];
    }
    if (screen === 'watch') {
      return [
        { label: 'Give me a gentle clue', prompt: 'Give me a gentle hint for what to tap in this story.' },
        { label: 'Tell me a fun fact', prompt: 'Share one simple, joyful toddler fact about what is in this garden picture.' },
      ];
    }
    if (screen === 'trace') {
      return [
        { label: 'How do I start?', prompt: 'Explain gently how to trace this letter or shape starting from dot 1.' },
        { label: 'Say a word with this letter', prompt: 'Tell me two easy toddler words that begin with this letter or shape.' },
      ];
    }
    if (screen === 'counting') {
      return [
        { label: 'Count the pictures with me', prompt: `Encourage ${settings.childName} to tap each animal or object one by one and trace the number inside the green dashed box.` },
        { label: 'How do I write this number?', prompt: 'Give a simple 2-sentence toddler tip for tracing numbers 1, 2, 3, 4, or 5 cleanly.' },
      ];
    }
    if (screen === 'explore') {
      return [
        { label: 'Give me a riddle clue', prompt: `Give ${settings.childName} a gentle, playful hint for this riddle without saying the final answer word.` },
        { label: 'How do weekly streaks work?', prompt: `Explain warmly in 2 short sentences that riddles are solved one after another in weekly packs of 6, and visiting daily builds a streak that unlocks the next week's riddles faster.` },
      ];
    }
    return [
      {
        label: 'Sing a gentle rhyme with music',
        prompt: '',
        onSelect: () => {
          triggerCelebrate();
          void voice.singWithMusic(
            `Twinkle, twinkle, little star, how I wonder what you are! Up above the world so high, like a diamond in the sky.`,
            'twinkle'
          );
        },
      },
      { label: 'Tell a tiny frog story', prompt: 'Tell a joyful 2-sentence story about a little green frog jumping on a lily pad.' },
    ];
  }, [activeRhymeCard, screen, settings.childName, voice]);

  const openActivity = (next: ProgressTargetActivity) => {
    voice.stopAudio();
    setScreen(next);
    if (next !== 'rhymes') {
      setActiveRhymeCard(null);
    }
    if (next === 'home') {
      setContext({
        childName: settings.childName,
        activity: 'Toddler Home',
        detail: 'Choosing Rhymes & Songs, Watch, Trace, Count, or Play & Guess',
      });
    }
  };

  return (
    <div className="min-h-screen bg-[#E3EEFF] text-[#10213F]">
      {/* Brand Header + Spacious Aligned Navigation Grid (Tablet mirrors Mobile below xl) */}
      <header className="sticky top-0 z-30 border-b border-[#C7DCFF] bg-white/95 backdrop-blur-xs">
        <div className="mx-auto max-w-[680px] px-4 py-3 sm:px-6 xl:max-w-[1200px] xl:px-8">
          {/* Top Brand & Utility Actions Row */}
          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => openActivity('home')}
              className="inline-flex items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1F6FEB]"
              aria-label="Talent Farm Dashboard"
            >
              <TalentFarmLogo size="sm" />
            </button>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setCalmDownOpen(true)}
                className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-[#C7DCFF] bg-[#F5F8FC] px-2.5 text-[11px] font-bold text-[#187A41] transition-colors hover:bg-[#E3F6EA] whitespace-nowrap shrink-0 sm:h-10 sm:px-3 sm:text-xs"
              >
                <Wind className="h-3.5 w-3.5 shrink-0" />
                <span className="hidden sm:inline">Take a breath</span>
                <span className="sm:hidden">Breathe</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  voice.stopAudio();
                  onSignOut();
                }}
                aria-label="Sign out or switch family profile"
                className="inline-flex h-9 items-center gap-1 rounded-xl border border-slate-200 bg-white px-2.5 text-[11px] font-bold text-[#4A5B78] transition-colors hover:border-[#1F6FEB] hover:text-[#10213F] whitespace-nowrap shrink-0 sm:h-10 sm:px-3 sm:text-xs"
              >
                <LogOut className="h-3.5 w-3.5 shrink-0" />
                <span>Sign out</span>
              </button>
            </div>
          </div>

          {/* Single Dashboard button shown only on inner activity pages */}
          {screen !== 'home' && (
            <nav
              aria-label="Primary navigation"
              className="mt-2.5 flex items-center border-t border-slate-100 pt-2.5"
            >
              <button
                type="button"
                onClick={() => openActivity('home')}
                className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-[#1F6FEB] px-4 text-xs font-bold text-white transition-colors hover:bg-[#0A2A66] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F6FEB] sm:text-sm"
              >
                <Home className="h-4 w-4 shrink-0" />
                <span>Dashboard</span>
              </button>
            </nav>
          )}
        </div>
      </header>

      <div className="mx-auto flex min-h-[calc(100vh-65px)] max-w-[680px] flex-col justify-between px-4 py-5 sm:px-6 xl:max-w-[1200px] xl:px-8 xl:py-6">
        {/* Learner Greeting Strip */}
        {screen !== 'progress' && (
          <div className="mb-4 flex items-center gap-3 rounded-2xl border border-[#C7DCFF] bg-white/80 px-4 py-3">
            <SeedlingAvatar size={46} />
            <div>
              <h1
                className="text-lg font-bold tracking-tight text-[#10213F] sm:text-xl"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Hi, {settings.childName}!
              </h1>
              <p className="text-xs font-medium text-[#4A5B78]">
                Calm garden · {settings.dailyLimitMinutes} min goal
              </p>
            </div>
          </div>
        )}

        {/* Main Workspace: Mobile & Tablet share single column stack; Desktop (xl+) splits 7/5 */}
        {screen === 'progress' ? (
          <main className="mb-5">
            <ProgressDashboard
              childName={settings.childName}
              gardenSeeds={gardenSeeds}
              dailyLimitMinutes={settings.dailyLimitMinutes}
              onNavigateActivity={openActivity}
            />
          </main>
        ) : (
          <main className="mb-5 grid grid-cols-1 items-start gap-5 xl:grid-cols-12 xl:gap-6">
            <div className="xl:col-span-7">
              {screen === 'home' && (
                <div className="space-y-4">
                  {/* Featured Circle Time Book Card */}
                  <button
                    type="button"
                    onClick={() => openActivity('rhymes')}
                    className="flex min-h-[116px] w-full items-center justify-between gap-3 rounded-[24px] border-2 border-[#187A41] bg-[#E3F6EA] p-4 text-left text-[#10213F] transition-transform hover:scale-[1.01] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0A2A66] sm:p-5"
                  >
                    <div className="flex items-center gap-3.5">
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#187A41] text-white">
                        <BookOpen className="h-6 w-6" />
                      </span>
                      <div className="min-w-0">
                        <div className="text-[11px] font-bold uppercase tracking-wide text-[#187A41]">
                          Circle Time · 57 Cards
                        </div>
                        <div
                          className="mt-0.5 text-lg font-bold leading-snug sm:text-xl"
                          style={{ fontFamily: 'var(--font-display)' }}
                        >
                          Rhymes, Songs &amp; Fingerplays
                        </div>
                        <p className="mt-0.5 text-xs font-medium text-[#187A41]">
                          Sing along &amp; act out fingerplays with Ms. Clover
                        </p>
                      </div>
                    </div>

                    <div className="hidden shrink-0 items-center gap-2 sm:flex" aria-hidden="true">
                      <img
                        src={RHYME_GENERATED_IMAGES.pondFrogs}
                        alt=""
                        referrerPolicy="no-referrer"
                        className="h-14 w-16 rounded-xl border-2 border-white object-cover shadow-xs"
                      />
                      <img
                        src={RHYME_GENERATED_IMAGES.twinkleNight}
                        alt=""
                        referrerPolicy="no-referrer"
                        className="h-14 w-16 rounded-xl border-2 border-white object-cover shadow-xs"
                      />
                    </div>
                  </button>

                  {/* Consistent 2x2 Grid Arrangement across Mobile, Tablet, and Desktop */}
                  <div className="grid grid-cols-2 gap-3.5 sm:gap-4">
                    {/* 1. Watch Card */}
                    <button
                      type="button"
                      onClick={() => openActivity('watch')}
                      className="flex min-h-[148px] flex-col justify-between rounded-[22px] bg-[#1F6FEB] p-4 text-left text-white transition-transform hover:scale-[1.01] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0A2A66] sm:min-h-[164px] sm:p-5"
                    >
                      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#1F6FEB]">
                        <Play className="ml-0.5 h-5 w-5 fill-current" />
                      </span>
                      <div>
                        <div className="text-lg font-bold leading-tight sm:text-xl">Watch</div>
                        <p className="mt-1 text-xs leading-snug text-[#E3EEFF]">
                          5 calm garden stories to tap
                        </p>
                      </div>
                    </button>

                    {/* 2. Trace Card */}
                    <button
                      type="button"
                      onClick={() => openActivity('trace')}
                      className="flex min-h-[148px] flex-col justify-between rounded-[22px] bg-[#187A41] p-4 text-left text-white transition-transform hover:scale-[1.01] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0A2A66] sm:min-h-[164px] sm:p-5"
                    >
                      <span
                        className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/15 text-2xl font-bold leading-none text-white"
                        style={{ fontFamily: 'var(--font-toddler)' }}
                      >
                        A
                      </span>
                      <div>
                        <div className="text-lg font-bold leading-tight sm:text-xl">Trace</div>
                        <p className="mt-1 text-xs leading-snug text-[#E3F6EA]">
                          All 26 letters A–Z with guides
                        </p>
                      </div>
                    </button>

                    {/* 3. Count & Write Card */}
                    <button
                      type="button"
                      onClick={() => openActivity('counting')}
                      className="flex min-h-[144px] flex-col justify-between rounded-[22px] border-2 border-[#1F6FEB] bg-white p-3.5 text-left text-[#10213F] transition-transform hover:scale-[1.01] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0A2A66] sm:min-h-[164px] sm:p-5"
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span
                          className="text-xl font-bold tracking-wide text-[#10213F] sm:text-2xl"
                          style={{ fontFamily: 'var(--font-toddler)' }}
                        >
                          1 2 3
                        </span>
                        <div className="flex items-center gap-0.5 shrink-0" aria-hidden="true">
                          <CountingSprite kind="fish-orange" size={26} />
                          <CountingSprite kind="star-gold" size={24} />
                        </div>
                      </div>
                      <div>
                        <div className="text-base font-bold leading-tight sm:text-lg">
                          Count &amp; Write
                        </div>
                        <p className="mt-1 text-xs leading-snug font-medium text-[#4A5B78]">
                          Animals, colors &amp; trace 1–5
                        </p>
                      </div>
                    </button>

                    {/* 4. Play & Guess Card */}
                    <button
                      type="button"
                      onClick={() => openActivity('explore')}
                      className="flex min-h-[144px] flex-col justify-between rounded-[22px] bg-[#0A2A66] p-3.5 text-left text-white transition-transform hover:scale-[1.01] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1F6FEB] sm:min-h-[164px] sm:p-5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#3BB873] text-[#0A2A66] sm:h-11 sm:w-11">
                          <HelpCircle className="h-5 w-5" />
                        </span>
                        <div className="shrink-0" aria-hidden="true">
                          <FlatFrogIllustration size={40} />
                        </div>
                      </div>
                      <div>
                        <div className="text-base font-bold leading-tight sm:text-lg">
                          Play &amp; Guess
                        </div>
                        <p className="mt-1 text-xs leading-snug text-[#E3EEFF]">
                          288 riddles · streaks &amp; awards
                        </p>
                      </div>
                    </button>
                  </div>
                </div>
              )}

              {screen === 'rhymes' && (
                <RhymesActivity
                  childName={settings.childName}
                  autoSpeak={settings.autoSpeak}
                  dyslexiaFont={settings.dyslexiaFont}
                  reduceMotion={settings.reduceMotion}
                  voice={voice}
                  onBackHome={() => openActivity('home')}
                  onEarnedSeed={earnedSeed}
                  onCelebrate={triggerCelebrate}
                  onOpenCalmDown={() => setCalmDownOpen(true)}
                  onContextChange={setContext}
                  onActiveCardChange={setActiveRhymeCard}
                />
              )}

              {screen === 'watch' && (
                <WatchActivity
                  childName={settings.childName}
                  autoSpeak={settings.autoSpeak}
                  reduceMotion={settings.reduceMotion}
                  voice={voice}
                  onBackHome={() => openActivity('home')}
                  onEarnedSeed={earnedSeed}
                  onCelebrate={triggerCelebrate}
                  onOpenCalmDown={() => setCalmDownOpen(true)}
                  onContextChange={setContext}
                />
              )}

              {screen === 'trace' && (
                <TraceActivity
                  childName={settings.childName}
                  autoSpeak={settings.autoSpeak}
                  reduceMotion={settings.reduceMotion}
                  voice={voice}
                  onBackHome={() => openActivity('home')}
                  onEarnedSeed={earnedSeed}
                  onCelebrate={triggerCelebrate}
                  onOpenCalmDown={() => setCalmDownOpen(true)}
                  onContextChange={setContext}
                />
              )}

              {screen === 'counting' && (
                <CountingWorksheetActivity
                  childName={settings.childName}
                  autoSpeak={settings.autoSpeak}
                  reduceMotion={settings.reduceMotion}
                  voice={voice}
                  onBackHome={() => openActivity('home')}
                  onEarnedSeed={earnedSeed}
                  onCelebrate={triggerCelebrate}
                  onOpenCalmDown={() => setCalmDownOpen(true)}
                  onContextChange={setContext}
                />
              )}

              {screen === 'explore' && (
                <RiddleGameActivity
                  childName={settings.childName}
                  autoSpeak={settings.autoSpeak}
                  reduceMotion={settings.reduceMotion}
                  voice={voice}
                  onBackHome={() => openActivity('home')}
                  onEarnedSeed={earnedSeed}
                  onCelebrate={triggerCelebrate}
                  onOpenCalmDown={() => setCalmDownOpen(true)}
                  onContextChange={setContext}
                />
              )}
            </div>

            <div className="xl:col-span-5">
              <TeacherVoiceCard
                voice={voice}
                context={context}
                quickPrompts={quickPrompts}
                dyslexiaFont={settings.dyslexiaFont}
                reduceMotion={settings.reduceMotion}
                celebrating={celebrating}
                onTapTeacher={handleTapTeacher}
              />
            </div>
          </main>
        )}

        {/* Bottom Growing Meadow Strip & Corner Parent Gear */}
        <footer className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <div
            className="flex flex-wrap items-center gap-2.5 rounded-[20px] border border-[#C7DCFF] bg-white/85 px-3.5 py-2"
            aria-label={`Garden progress: ${gardenSeeds} of 5 plants grown`}
          >
            <div className="flex items-center gap-1.5">
              {[1, 2, 3, 4, 5].map((stage) => {
                const grown = stage <= gardenSeeds;
                return (
                  <button
                    key={stage}
                    type="button"
                    onClick={() => handleTapMeadowPlant(stage, grown)}
                    aria-label={grown ? `${MEADOW_LABELS[stage - 1]} grown` : 'Seed waiting to sprout'}
                    className="transition-transform hover:scale-110 focus-visible:outline-2 focus-visible:outline-[#1F6FEB]"
                  >
                    <MeadowPlantIcon stage={stage} grown={grown} />
                  </button>
                );
              })}
            </div>
            <span className="text-xs font-bold text-[#187A41] tabular-nums sm:text-sm">
              Meadow {gardenSeeds} of 5
            </span>
          </div>

          <CornerParentGear onUnlocked={() => setParentGateOpen(true)} />
        </footer>
      </div>

      {calmDownOpen && (
        <CalmDownOverlay
          reduceMotion={settings.reduceMotion}
          voice={voice}
          onClose={() => setCalmDownOpen(false)}
        />
      )}

      <ParentGateModal
        isOpen={parentGateOpen}
        settings={settings}
        onSaveSettings={(next) => {
          setSettings(next);
          onUpdateAccountSettings(next);
          setContext((c) => ({ ...c, childName: next.childName }));
        }}
        onClose={() => setParentGateOpen(false)}
        onOpenGallery={() => {
          setParentGateOpen(false);
          onOpenDesignSystem();
        }}
      />
    </div>
  );
};
