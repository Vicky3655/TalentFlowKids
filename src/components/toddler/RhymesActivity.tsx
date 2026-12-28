import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Cloud,
  Cookie,
  Hand,
  Music,
  Search,
  Sparkles,
  Volume2,
  X,
} from 'lucide-react';
import {
  NURSERY_RHYMES_BOOK,
  NurseryRhymeCard,
  RHYME_CATEGORIES,
  RhymeCategory,
} from '../../data/nurseryRhymesBook';
import { TeacherContext, UseTeacherVoiceReturn } from '../../hooks/useTeacherVoice';
import { recordRhymeExplored } from '../../utils/familySession';
import { getMelodyPresetForRhyme } from '../../utils/rhymeMusicEngine';
import { FlatFrogIllustration } from './BotanicalIllustrations';
import { RhymeMotifIcon } from './RhymeMotifIcon';
import { RhymePictureCard } from './RhymePictureCard';

interface RhymesActivityProps {
  childName: string;
  autoSpeak: boolean;
  dyslexiaFont: boolean;
  reduceMotion: boolean;
  voice: UseTeacherVoiceReturn;
  onBackHome: () => void;
  onEarnedSeed: () => void;
  onCelebrate: () => void;
  onOpenCalmDown: () => void;
  onContextChange: (ctx: TeacherContext) => void;
  onActiveCardChange?: (card: NurseryRhymeCard | null) => void;
}

function interpolateName(text: string, childName: string): string {
  return text.replace(/\{CHILD_NAME\}/g, childName);
}

const THIS_OLD_MAN_ITEMS = [
  { num: 1, word: 'one', rhyme: 'on my thumb' },
  { num: 2, word: 'two', rhyme: 'on my shoe' },
  { num: 3, word: 'three', rhyme: 'on my knee' },
  { num: 4, word: 'four', rhyme: 'on my door' },
  { num: 5, word: 'five', rhyme: 'on my hive' },
  { num: 6, word: 'six', rhyme: 'on my sticks' },
  { num: 7, word: 'seven', rhyme: 'up to heaven' },
  { num: 8, word: 'eight', rhyme: 'on my gate' },
  { num: 9, word: 'nine', rhyme: 'all the time' },
  { num: 10, word: 'ten', rhyme: 'once again' },
];

const BUCKLE_SHOE_PAIRS = [
  { label: '1 - 2', text: 'One, two, buckle my shoe.' },
  { label: '3 - 4', text: 'Three, four, open the door.' },
  { label: '5 - 6', text: 'Five, six, pick up sticks.' },
  { label: '7 - 8', text: 'Seven, eight, lay them straight.' },
  { label: '9 - 10', text: 'Nine, ten, a good fat hen.' },
  { label: '11 - 12', text: 'Eleven, twelve, dig and delve.' },
  { label: '13 - 14', text: 'Thirteen, fourteen, maids a-courting.' },
  { label: '15 - 16', text: 'Fifteen, sixteen, maids in the kitchen.' },
  { label: '17 - 18', text: 'Seventeen, eighteen, maids a-waiting.' },
  { label: '19 - 20', text: "Nineteen, twenty, my plate's empty." },
];

const COLOR_MOVEMENTS = [
  { name: 'Red', hex: '#DC2626', action: 'Red! Put your hands on your head.' },
  { name: 'Blue', hex: '#1F6FEB', action: 'Blue! Put your hands on your shoe.' },
  { name: 'Green', hex: '#187A41', action: 'Green! Wash your face nice and clean.' },
  { name: 'Pink', hex: '#DB2777', action: 'Pink! Tap your finger and think, think, think.' },
  { name: 'Yellow', hex: '#CA8A04', action: 'Yellow! Wave hello to a friendly fellow.' },
  { name: 'Purple', hex: '#7C3AED', action: 'Purple! Make two little circles in the air.' },
  { name: 'Brown', hex: '#92400E', action: 'Brown! Turn yourself around and sit right down!' },
];

const WEARING_COLORS = [
  { name: 'Red', hex: '#DC2626' },
  { name: 'Blue', hex: '#1F6FEB' },
  { name: 'Green', hex: '#187A41' },
  { name: 'Yellow', hex: '#CA8A04' },
  { name: 'Orange', hex: '#EA580C' },
  { name: 'Purple', hex: '#7C3AED' },
];

const THUMBKIN_FINGERS = [
  { key: 'Thumbkin', label: 'Thumbkin' },
  { key: 'Pointer', label: 'Pointer' },
  { key: 'Tall man', label: 'Tall man' },
  { key: 'Ring man', label: 'Ring man' },
  { key: 'Pinkie', label: 'Pinkie' },
  { key: 'the whole family', label: 'Whole family' },
];

const CATEGORY_LABEL: Record<RhymeCategory, string> = {
  'classic-rhymes': 'Classic Rhyme',
  'counting-songs': 'Counting Song',
  fingerplays: 'Fingerplay',
  'movement-games': 'Movement',
};

export const RhymesActivity: React.FC<RhymesActivityProps> = ({
  childName,
  autoSpeak,
  dyslexiaFont,
  reduceMotion,
  voice,
  onBackHome,
  onEarnedSeed,
  onCelebrate,
  onOpenCalmDown,
  onContextChange,
  onActiveCardChange,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<'all' | RhymeCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCardIdx, setActiveCardIdx] = useState<number | null>(null);
  const [activeStanzaIdx, setActiveStanzaIdx] = useState<number>(0);

  // Interactive widget states (reset when switching card)
  const [frogCount, setFrogCount] = useState(5);
  const [ladybugCount, setLadybugCount] = useState(5);
  const [monkeyCount, setMonkeyCount] = useState(5);
  const [jellyCount, setJellyCount] = useState(3);
  const [jellyGoingUp, setJellyGoingUp] = useState(false);
  const [peterAway, setPeterAway] = useState(false);
  const [paulAway, setPaulAway] = useState(false);
  const [cookieHolder, setCookieHolder] = useState(childName);

  const activeCard = activeCardIdx !== null ? NURSERY_RHYMES_BOOK[activeCardIdx] : null;

  const filteredCards = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return NURSERY_RHYMES_BOOK.filter((card) => {
      if (selectedCategory !== 'all' && card.category !== selectedCategory) return false;
      if (!q) return true;
      const inTitle = card.title.toLowerCase().includes(q);
      const inLines = card.stanzas.some((s) =>
        s.lines.some((line) => line.toLowerCase().includes(q))
      );
      return inTitle || inLines || String(card.cardNumber) === q;
    });
  }, [selectedCategory, searchQuery]);

  // Reset interactive state & update teacher context when active card changes
  useEffect(() => {
    onActiveCardChange?.(activeCard);

    if (!activeCard) {
      onContextChange({
        childName,
        activity: 'Circle Time Rhymes & Songs',
        detail: 'Browsing all 57 nursery rhymes, songs, and fingerplays from the circle time book',
      });
      return;
    }

    setActiveStanzaIdx(0);
    setFrogCount(5);
    setLadybugCount(5);
    setMonkeyCount(5);
    setJellyCount(3);
    setJellyGoingUp(false);
    setPeterAway(false);
    setPaulAway(false);
    setCookieHolder(childName);

    recordRhymeExplored(activeCard.id);
    onContextChange({
      childName,
      activity: `Circle Time Card ${activeCard.cardNumber}: ${activeCard.title}`,
      detail: activeCard.stanzas[0]?.actionCue || 'Reading and doing fingerplays together',
    });

    const melodyPreset = getMelodyPresetForRhyme(activeCard.id);
    const firstLines = activeCard.stanzas[0]?.lines
      .map((l) => interpolateName(l, childName))
      .join(' ');
    const intro = `Let us sing "${activeCard.title}" together, ${childName}!`;
    if (autoSpeak && firstLines) {
      void voice.singWithMusic(firstLines, melodyPreset.id, activeCard.stanzas[0]?.voiceStyle);
    } else {
      voice.setLocalCaption(intro);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeCardIdx]);

  const activeMelodyPreset = activeCard ? getMelodyPresetForRhyme(activeCard.id) : null;

  const singCardStanza = (card: NurseryRhymeCard, idx: number) => {
    setActiveStanzaIdx(idx);
    const stanza = card.stanzas[idx];
    if (!stanza) return;
    const text = stanza.lines.map((l) => interpolateName(l, childName)).join(' ');
    const melody = getMelodyPresetForRhyme(card.id);
    onCelebrate();
    void voice.singWithMusic(text, melody.id, stanza.voiceStyle);
  };

  const singFullCard = (card: NurseryRhymeCard) => {
    const fullText = card.stanzas
      .map((s) => s.lines.map((l) => interpolateName(l, childName)).join(' '))
      .join(' ');
    const melody = getMelodyPresetForRhyme(card.id);
    onCelebrate();
    void voice.singWithMusic(fullText, melody.id, card.stanzas[0]?.voiceStyle);
  };

  const finishRhymeReward = () => {
    onEarnedSeed();
    onCelebrate();
    const praise = `Hooray, ${childName}! You sang and moved along with "${activeCard?.title}". Here is a new garden seed!`;
    if (autoSpeak) {
      void voice.speakText(praise);
    } else {
      voice.setLocalCaption(praise);
    }
  };

  /* --------------------------------------------------------------------------
     BROWSE VIEW (All 57 Book Cards)
     -------------------------------------------------------------------------- */
  if (!activeCard) {
    return (
      <section className="rounded-[24px] border-2 border-[#C7DCFF] bg-white p-4 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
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
              Circle Time Book
            </p>
            <h2
              className="text-lg font-bold text-[#10213F] sm:text-xl"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              57 Rhymes &amp; Songs
            </h2>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-4 flex flex-wrap gap-1.5 sm:gap-2" role="tablist" aria-label="Rhyme categories">
          {RHYME_CATEGORIES.map((cat) => {
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat.id)}
                className={`h-9 rounded-xl px-3 text-xs font-bold transition-colors sm:h-10 sm:px-3.5 ${
                  active
                    ? 'bg-[#1F6FEB] text-white'
                    : 'border border-[#C7DCFF] bg-[#F5F8FC] text-[#10213F] hover:bg-[#E3EEFF]'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Simple Search Bar */}
        <div className="relative mt-4">
          <Search
            className="pointer-events-none absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2 text-[#4A5B78]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Find a rhyme, animal, or song (e.g. frog, spider, star)…"
            aria-label="Search nursery rhymes"
            className="min-h-[50px] w-full rounded-2xl border-2 border-[#C7DCFF] bg-[#F5F8FC] pr-11 pl-11 text-base font-medium text-[#10213F] placeholder:text-[#64748B] focus:border-[#1F6FEB] focus:bg-white focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear search"
              className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full p-1.5 text-[#4A5B78] hover:bg-[#E3EEFF]"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Grid of Calm Rhyme Cards (vertical image+text in mobile 2-col grid; horizontal on sm+) */}
        <div className="mt-4 grid max-h-[520px] grid-cols-2 gap-2.5 overflow-y-auto pr-1 sm:gap-3">
          {filteredCards.map((card) => {
            const globalIndex = NURSERY_RHYMES_BOOK.findIndex((c) => c.id === card.id);
            const firstLine = interpolateName(card.stanzas[0]?.lines[0] || '', childName);
            return (
              <button
                key={card.id}
                type="button"
                onClick={() => setActiveCardIdx(globalIndex)}
                className="flex flex-col items-stretch gap-2 rounded-2xl border-2 border-[#E3EEFF] bg-[#F5F8FC] p-2.5 text-left transition-colors hover:border-[#1F6FEB] hover:bg-white focus-visible:outline-2 focus-visible:outline-[#1F6FEB] sm:flex-row sm:items-center sm:gap-3 sm:p-3"
              >
                <RhymePictureCard card={card} size="grid-card" />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-1">
                    <span className="truncate text-[10px] font-bold text-[#187A41] sm:text-[11px]">
                      #{card.cardNumber} · {CATEGORY_LABEL[card.category]}
                    </span>
                    {card.interactiveMode && (
                      <Hand className="h-3.5 w-3.5 shrink-0 text-[#1F6FEB]" aria-label="Interactive play" />
                    )}
                  </div>
                  <div
                    className="mt-0.5 truncate text-xs font-bold text-[#10213F] sm:text-sm"
                    style={{ fontFamily: dyslexiaFont ? 'var(--font-dyslexia)' : 'var(--font-display)' }}
                  >
                    {card.title}
                  </div>
                  <p className="mt-0.5 truncate text-[11px] font-medium text-[#4A5B78]">{firstLine}</p>
                </div>
              </button>
            );
          })}

          {filteredCards.length === 0 && (
            <div className="col-span-full rounded-2xl bg-[#F5F8FC] p-8 text-center">
              <p className="text-base font-bold text-[#10213F]">
                No rhyme matched “{searchQuery}”.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('all');
                }}
                className="mt-3 min-h-[44px] rounded-2xl bg-[#1F6FEB] px-5 text-sm font-bold text-white"
              >
                Show all 57 rhymes
              </button>
            </div>
          )}
        </div>
      </section>
    );
  }

  /* --------------------------------------------------------------------------
     CIRCLE TIME READER & INTERACTIVE FINGERPLAY STAGE
     -------------------------------------------------------------------------- */
  const hasPrev = activeCardIdx !== null && activeCardIdx > 0;
  const hasNext = activeCardIdx !== null && activeCardIdx < NURSERY_RHYMES_BOOK.length - 1;

  const renderInteractiveWidget = () => {
    const mode = activeCard.interactiveMode;
    if (!mode) return null;

    if (mode === 'countdown-frogs') {
      return (
        <div className="mt-4 rounded-[22px] border-2 border-[#B6E8CA] bg-[#E3F6EA] p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm font-bold text-[#187A41]">
              Tap a frog to jump into the cool pool! ({frogCount} on the log)
            </p>
            <button
              type="button"
              onClick={() => setFrogCount(5)}
              className="min-h-[38px] rounded-xl bg-white px-3 text-xs font-bold text-[#187A41] hover:bg-[#F5F8FC]"
            >
              Reset 5 frogs
            </button>
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-3">
            {[1, 2, 3, 4, 5].map((n) => {
              const onLog = n <= frogCount;
              return (
                <button
                  key={n}
                  type="button"
                  onClick={() => {
                    const next = onLog ? Math.max(0, frogCount - 1) : Math.min(5, frogCount + 1);
                    setFrogCount(next);
                    onCelebrate();
                    const spoken =
                      next === 0
                        ? 'Splash! Five green and speckled frogs swam into the cool pool!'
                        : `Splash! One jumped into the pool, where it was nice and cool! Now there are ${next} green speckled frogs!`;
                    void voice.singWithMusic(spoken, getMelodyPresetForRhyme(activeCard.id).id);
                  }}
                  aria-label={onLog ? `Frog ${n} on log, tap to splash` : `Frog ${n} in pool`}
                  className={`flex h-16 w-16 items-center justify-center rounded-2xl border-2 transition-transform ${
                    onLog
                      ? 'border-[#187A41] bg-white hover:scale-105'
                      : 'border-[#C7DCFF] bg-[#E3EEFF] opacity-55'
                  }`}
                >
                  <FlatFrogIllustration size={46} />
                </button>
              );
            })}
          </div>
        </div>
      );
    }

    if (mode === 'countdown-ladybugs') {
      return (
        <div className="mt-4 rounded-[22px] border-2 border-[#B6E8CA] bg-[#E3F6EA] p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm font-bold text-[#187A41]">
              Tap a ladybug to fly away! ({ladybugCount} left)
            </p>
            <button
              type="button"
              onClick={() => setLadybugCount(5)}
              className="min-h-[38px] rounded-xl bg-white px-3 text-xs font-bold text-[#187A41]"
            >
              Reset 5 ladybugs
            </button>
          </div>
          <div className="mt-3 flex flex-wrap gap-3">
            {[1, 2, 3, 4, 5].map((n) => {
              const present = n <= ladybugCount;
              return (
                <button
                  key={n}
                  type="button"
                  onClick={() => {
                    const next = present ? Math.max(0, ladybugCount - 1) : 5;
                    setLadybugCount(next);
                    onCelebrate();
                    const line =
                      next === 0
                        ? 'She flew away, and then there were none!'
                        : next === 1
                        ? 'One flew away, and then there was one!'
                        : `One flew away, then there were ${next} little ladybugs!`;
                    void voice.singWithMusic(line, getMelodyPresetForRhyme(activeCard.id).id);
                  }}
                  aria-label={present ? `Ladybug ${n}, tap to fly away` : `Ladybug ${n} flew away`}
                  className={`flex h-16 w-16 items-center justify-center rounded-2xl border-2 text-lg font-bold transition-transform ${
                    present
                      ? 'border-[#187A41] bg-white text-[#187A41] hover:scale-105'
                      : 'border-slate-200 bg-white/50 text-slate-400'
                  }`}
                >
                  {present ? (
                    <RhymeMotifIcon motif="ladybug" category="counting-songs" size={44} />
                  ) : (
                    <Cloud className="h-6 w-6 text-[#94A3B8]" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      );
    }

    if (mode === 'countdown-monkeys') {
      return (
        <div className="mt-4 rounded-[22px] border-2 border-[#C7DCFF] bg-[#F5F8FC] p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm font-bold text-[#0A2A66]">
              {monkeyCount} little {monkeyCount === 1 ? 'monkey' : 'monkeys'} swinging on a tree!
            </p>
            <button
              type="button"
              onClick={() => setMonkeyCount(5)}
              className="min-h-[38px] rounded-xl border border-[#C7DCFF] bg-white px-3 text-xs font-bold text-[#0A2A66]"
            >
              Reset 5 monkeys
            </button>
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-3">
            {[1, 2, 3, 4, 5].map((n) => {
              const present = n <= monkeyCount;
              return (
                <span
                  key={n}
                  className={`flex h-12 w-12 items-center justify-center rounded-2xl border text-lg font-bold ${
                    present
                      ? 'border-[#1F6FEB] bg-white text-[#0A2A66]'
                      : 'border-slate-200 bg-slate-100 text-slate-400'
                  }`}
                >
                  {present ? `#${n}` : '–'}
                </span>
              );
            })}
            <button
              type="button"
              onClick={() => {
                const next = monkeyCount > 0 ? monkeyCount - 1 : 5;
                setMonkeyCount(next);
                onCelebrate();
                const line =
                  next === 0
                    ? 'Shhh! Along came Mister Alligator, quiet as can be... SNAP! No more monkeys swinging on the tree!'
                    : `Along came Mister Alligator, quiet as can be... SNAP! Now ${next} little ${
                        next === 1 ? 'monkey' : 'monkeys'
                      } swinging on a tree!`;
                void voice.singWithMusic(
                  line,
                  getMelodyPresetForRhyme(activeCard.id).id,
                  'Playful preschool teacher whispering softly then clapping cheerfully on SNAP'
                );
              }}
              className="ml-auto min-h-[52px] rounded-2xl bg-[#187A41] px-5 text-base font-bold text-white hover:bg-[#136033]"
            >
              {monkeyCount > 0 ? 'Whisper & SNAP!' : 'Play again (5)'}
            </button>
          </div>
        </div>
      );
    }

    if (mode === 'countdown-jellyfish') {
      return (
        <div className="mt-4 rounded-[22px] border-2 border-[#C7DCFF] bg-[#E3EEFF] p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm font-bold text-[#0A2A66]">
              {jellyCount} jelly fish sitting on a rock ({jellyGoingUp ? 'Climbing up!' : 'Jumping off!'})
            </p>
            <button
              type="button"
              onClick={() => {
                if (!jellyGoingUp) {
                  if (jellyCount > 0) {
                    const next = jellyCount - 1;
                    setJellyCount(next);
                    if (next === 0) setJellyGoingUp(true);
                    void voice.speakText(
                      next === 0
                        ? 'Splash! No jelly fish, no jelly fish, no jelly fish sitting on a rock!'
                        : `One jumped off! Splash! ${next} jelly fish sitting on a rock.`
                    );
                  }
                } else {
                  const next = jellyCount + 1;
                  setJellyCount(next);
                  if (next >= 3) setJellyGoingUp(false);
                  onCelebrate();
                  void voice.speakText(
                    `One climbed up! Hooray! ${next} jelly fish sitting on a rock!`
                  );
                }
              }}
              className="min-h-[48px] rounded-2xl bg-[#1F6FEB] px-5 text-sm font-bold text-white hover:bg-[#0A2A66]"
            >
              {jellyGoingUp ? 'Climb up! Hooray!' : 'Jump off! Splash!'}
            </button>
          </div>
          <div className="mt-3 flex gap-3">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className={`flex h-14 w-20 items-center justify-center rounded-2xl border-2 text-sm font-bold ${
                  n <= jellyCount
                    ? 'border-[#1F6FEB] bg-white text-[#1F6FEB]'
                    : 'border-white/70 bg-white/40 text-[#4A5B78]'
                }`}
              >
                {n <= jellyCount ? `Jelly #${n}` : 'Splash!'}
              </div>
            ))}
          </div>
        </div>
      );
    }

    if (mode === 'numbers-1-10') {
      return (
        <div className="mt-4 rounded-[22px] border-2 border-[#B6E8CA] bg-[#E3F6EA] p-4">
          <p className="text-sm font-bold text-[#187A41]">
            Tap any number 1 to 10 to sing This Old Man:
          </p>
          <div className="mt-3 grid grid-cols-5 gap-2">
            {THIS_OLD_MAN_ITEMS.map((item) => (
              <button
                key={item.num}
                type="button"
                onClick={() => {
                  onCelebrate();
                  void voice.singWithMusic(
                    `This old man, he played ${item.word}, he played knickknack ${item.rhyme}! With a knickknack patty whack, give a dog a bone, this old man came rolling home.`,
                    getMelodyPresetForRhyme(activeCard.id).id
                  );
                }}
                className="min-h-[48px] rounded-2xl border border-[#B6E8CA] bg-white text-base font-bold text-[#0A2A66] hover:border-[#187A41] hover:bg-[#F5F8FC]"
              >
                {item.num}
              </button>
            ))}
          </div>
        </div>
      );
    }

    if (mode === 'numbers-1-20') {
      return (
        <div className="mt-4 rounded-[22px] border-2 border-[#B6E8CA] bg-[#E3F6EA] p-4">
          <p className="text-sm font-bold text-[#187A41]">
            Tap a pair of numbers to hear Ms. Clover count and rhyme:
          </p>
          <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-5">
            {BUCKLE_SHOE_PAIRS.map((pair) => (
              <button
                key={pair.label}
                type="button"
                onClick={() => {
                  onCelebrate();
                  void voice.speakText(pair.text);
                }}
                className="min-h-[46px] rounded-2xl border border-[#B6E8CA] bg-white px-2 text-sm font-bold text-[#0A2A66] hover:border-[#187A41]"
              >
                {pair.label}
              </button>
            ))}
          </div>
        </div>
      );
    }

    if (mode === 'colors-movement') {
      return (
        <div className="mt-4 rounded-[22px] border-2 border-[#C7DCFF] bg-[#F5F8FC] p-4">
          <p className="text-sm font-bold text-[#0A2A66]">
            Tap a color to hear the movement:
          </p>
          <div className="mt-3 flex flex-wrap gap-2.5">
            {COLOR_MOVEMENTS.map((c) => (
              <button
                key={c.name}
                type="button"
                onClick={() => {
                  onCelebrate();
                  void voice.speakText(c.action);
                }}
                className="flex min-h-[50px] items-center gap-2.5 rounded-2xl border-2 border-white bg-white px-4 text-base font-bold text-[#10213F] shadow-xs hover:border-[#1F6FEB]"
              >
                <span
                  className="h-5 w-5 rounded-full border border-black/15"
                  style={{ backgroundColor: c.hex }}
                  aria-hidden="true"
                />
                {c.name}
              </button>
            ))}
          </div>
        </div>
      );
    }

    if (mode === 'wearing-colors') {
      return (
        <div className="mt-4 rounded-[22px] border-2 border-[#C7DCFF] bg-[#F5F8FC] p-4">
          <p className="text-sm font-bold text-[#0A2A66]">
            What color are you wearing today? Tap to sing!
          </p>
          <div className="mt-3 flex flex-wrap gap-2.5">
            {WEARING_COLORS.map((c) => (
              <button
                key={c.name}
                type="button"
                onClick={() => {
                  onCelebrate();
                  void voice.singWithMusic(
                    `If you're wearing ${c.name.toLowerCase()} today, ${c.name.toLowerCase()} today, ${c.name.toLowerCase()} today, if you're wearing ${c.name.toLowerCase()} today, stand up and say Hooray!`,
                    getMelodyPresetForRhyme(activeCard.id).id
                  );
                }}
                className="flex min-h-[50px] items-center gap-2.5 rounded-2xl border-2 border-white bg-white px-4 text-base font-bold text-[#10213F] hover:border-[#1F6FEB]"
              >
                <span
                  className="h-5 w-5 rounded-full border border-black/15"
                  style={{ backgroundColor: c.hex }}
                  aria-hidden="true"
                />
                {c.name}
              </button>
            ))}
          </div>
        </div>
      );
    }

    if (mode === 'finger-family') {
      return (
        <div className="mt-4 rounded-[22px] border-2 border-[#C7DCFF] bg-[#E3EEFF] p-4">
          <p className="text-sm font-bold text-[#0A2A66]">
            Tap a finger to sing Where Is Thumbkin?
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {THUMBKIN_FINGERS.map((f) => (
              <button
                key={f.key}
                type="button"
                onClick={() => {
                  onCelebrate();
                  void voice.singWithMusic(
                    `Where is ${f.key}? Where is ${f.key}? Here I am, here I am! How are you today sir? Very well I thank you! Run away, run away.`,
                    getMelodyPresetForRhyme(activeCard.id).id
                  );
                }}
                className="min-h-[48px] rounded-2xl border border-[#C7DCFF] bg-white px-4 text-sm font-bold text-[#0A2A66] hover:border-[#1F6FEB]"
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>
      );
    }

    if (mode === 'blackbirds') {
      return (
        <div className="mt-4 rounded-[22px] border-2 border-[#C7DCFF] bg-[#F5F8FC] p-4">
          <p className="text-sm font-bold text-[#0A2A66]">
            Tap Peter &amp; Paul to fly behind your back and come back!
          </p>
          <div className="mt-3 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => {
                const next = !peterAway;
                setPeterAway(next);
                onCelebrate();
                void voice.speakText(next ? 'Fly away, Peter! Put one hand behind your back.' : 'Come back, Peter! Bring your hand back.');
              }}
              className={`min-h-[52px] flex-1 rounded-2xl px-4 text-base font-bold ${
                peterAway
                  ? 'border-2 border-[#1F6FEB] bg-white text-[#0A2A66]'
                  : 'bg-[#1F6FEB] text-white'
              }`}
            >
              {peterAway ? 'Come back, Peter!' : 'Fly away, Peter!'}
            </button>
            <button
              type="button"
              onClick={() => {
                const next = !paulAway;
                setPaulAway(next);
                onCelebrate();
                void voice.speakText(next ? 'Fly away, Paul! Put your other hand behind your back.' : 'Come back, Paul! Bring your second hand back.');
              }}
              className={`min-h-[52px] flex-1 rounded-2xl px-4 text-base font-bold ${
                paulAway
                  ? 'border-2 border-[#187A41] bg-white text-[#187A41]'
                  : 'bg-[#187A41] text-white'
              }`}
            >
              {paulAway ? 'Come back, Paul!' : 'Fly away, Paul!'}
            </button>
          </div>
        </div>
      );
    }

    if (mode === 'name-syllables') {
      return (
        <div className="mt-4 rounded-[22px] border-2 border-[#C7DCFF] bg-[#E3EEFF] p-4">
          <p className="text-sm font-bold text-[#0A2A66]">
            Play with {childName}&apos;s name!
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                onCelebrate();
                void voice.speakText(`Hickety pickety bumblebee, who can say their name for me? ${childName}!`);
              }}
              className="min-h-[48px] rounded-2xl bg-[#1F6FEB] px-4 text-sm font-bold text-white"
            >
              Say &ldquo;{childName}&rdquo;
            </button>
            <button
              type="button"
              onClick={() => {
                onCelebrate();
                void voice.speakText(`Clap it! Clap the syllables of ${childName} together!`);
              }}
              className="min-h-[48px] rounded-2xl border border-[#C7DCFF] bg-white px-4 text-sm font-bold text-[#0A2A66]"
            >
              Clap it
            </button>
            <button
              type="button"
              onClick={() => {
                onCelebrate();
                void voice.speakText(`Snap it! Snap the syllables of ${childName}!`);
              }}
              className="min-h-[48px] rounded-2xl border border-[#C7DCFF] bg-white px-4 text-sm font-bold text-[#0A2A66]"
            >
              Snap it
            </button>
            <button
              type="button"
              onClick={() => {
                onCelebrate();
                void voice.speakText(
                  `Whisper it... ${childName}. Now mouth ${childName} with no sound at all!`,
                  'Soft, gentle whisper voice'
                );
              }}
              className="min-h-[48px] rounded-2xl border border-[#C7DCFF] bg-white px-4 text-sm font-bold text-[#0A2A66]"
            >
              Whisper &amp; No sound
            </button>
          </div>
        </div>
      );
    }

    if (mode === 'cookie-jar') {
      const friends = [childName, 'Kristi', 'Tony', 'Ms. Clover'];
      return (
        <div className="mt-4 rounded-[22px] border-2 border-[#C7DCFF] bg-[#F5F8FC] p-4">
          <p className="text-sm font-bold text-[#0A2A66]">
            Who has the paper cookie? ({cookieHolder}) — tap a friend to pass the cookie!
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {friends.map((friend) => (
              <button
                key={friend}
                type="button"
                onClick={() => {
                  setCookieHolder(friend);
                  onCelebrate();
                  void voice.singWithMusic(
                    `${friend} stole the cookie from the cookie jar! Who me? Yes you! Couldn't be! Then who?`,
                    getMelodyPresetForRhyme(activeCard.id).id
                  );
                }}
                className={`inline-flex min-h-[48px] items-center gap-2 rounded-2xl px-4 text-sm font-bold ${
                  cookieHolder === friend
                    ? 'bg-[#1F6FEB] text-white'
                    : 'border border-[#C7DCFF] bg-white text-[#0A2A66]'
                }`}
              >
                <Cookie className="h-4 w-4" />
                {friend}
              </button>
            ))}
          </div>
        </div>
      );
    }

    if (mode === 'kittens-qa') {
      return (
        <div className="mt-4 rounded-[22px] border-2 border-[#C7DCFF] bg-[#F5F8FC] p-4">
          <p className="text-sm font-bold text-[#0A2A66]">
            Circle Time Questions &amp; Movement:
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {(activeCard.discussionQuestions || []).map((q) => (
              <button
                key={q}
                type="button"
                onClick={() =>
                  void voice.askTeacher(
                    `Ask ${childName} this circle time question about the Three Little Kittens song and give a warm, cheerful hint: "${q}"`,
                    {
                      childName,
                      activity: '3 Little Kittens',
                      detail: q,
                    }
                  )
                }
                className="min-h-[46px] rounded-2xl border border-[#C7DCFF] bg-white px-4 text-left text-sm font-bold text-[#0A2A66] hover:border-[#1F6FEB]"
              >
                {q}
              </button>
            ))}
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() =>
                void voice.speakText(
                  `Stomp, stomp, stomp! Walk slowly with heavy ponderous steps like kittens looking for lost mittens!`
                )
              }
              className="min-h-[46px] rounded-2xl bg-[#0A2A66] px-4 text-sm font-bold text-white"
            >
              Act out: Heavy movement
            </button>
            <button
              type="button"
              onClick={() =>
                void voice.speakText(
                  `Tiptoe, tiptoe, gentle and light! Dance softly for the happy chorus!`
                )
              }
              className="min-h-[46px] rounded-2xl bg-[#187A41] px-4 text-sm font-bold text-white"
            >
              Act out: Light &amp; gentle movement
            </button>
          </div>
        </div>
      );
    }

    return null;
  };

  return (
    <section className="rounded-[24px] border-2 border-[#C7DCFF] bg-white p-4 sm:p-6">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <button
          type="button"
          onClick={() => {
            voice.stopAudio();
            setActiveCardIdx(null);
          }}
          className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-[#C7DCFF] bg-[#F5F8FC] px-3 text-xs font-bold text-[#0A2A66] hover:bg-[#E3EEFF] sm:text-sm"
        >
          <ArrowLeft className="h-4 w-4 shrink-0" />
          All 57 rhymes
        </button>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            disabled={!hasPrev}
            onClick={() => setActiveCardIdx((i) => (i !== null && i > 0 ? i - 1 : i))}
            aria-label="Previous rhyme"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#C7DCFF] bg-[#F5F8FC] text-[#0A2A66] hover:bg-[#E3EEFF] disabled:opacity-40"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <span className="px-1.5 text-xs font-bold text-[#4A5B78] tabular-nums sm:text-sm">
            {activeCard.cardNumber} / {NURSERY_RHYMES_BOOK.length}
          </span>
          <button
            type="button"
            disabled={!hasNext}
            onClick={() =>
              setActiveCardIdx((i) =>
                i !== null && i < NURSERY_RHYMES_BOOK.length - 1 ? i + 1 : i
              )
            }
            aria-label="Next rhyme"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#C7DCFF] bg-[#F5F8FC] text-[#0A2A66] hover:bg-[#E3EEFF] disabled:opacity-40"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Storybook Picture Banner + Card Header */}
      <div className="mt-4 grid grid-cols-1 items-center gap-4 border-b border-[#E3EEFF] pb-4 xl:grid-cols-12">
        <div className="xl:col-span-5">
          <RhymePictureCard card={activeCard} size="banner" />
        </div>

        <div className="flex flex-col justify-between gap-3.5 xl:col-span-7">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wide text-[#187A41]">
              {CATEGORY_LABEL[activeCard.category]} · Book Page {activeCard.pageNumber}
            </p>
            <h2
              className="mt-1 text-xl font-bold text-[#10213F] sm:text-2xl"
              style={{ fontFamily: dyslexiaFont ? 'var(--font-dyslexia)' : 'var(--font-display)' }}
            >
              {activeCard.title}
            </h2>
            {activeMelodyPreset && (
              <p className="mt-1.5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#1F6FEB]">
                <Music className="h-4 w-4 shrink-0" />
                <span>
                  Tune: {activeMelodyPreset.label}
                  {activeCard.tuneNote ? ` · ${activeCard.tuneNote}` : ''}
                </span>
              </p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
            <button
              type="button"
              onClick={() =>
                voice.isSpeaking || voice.isPlayingMusic
                  ? voice.stopAudio()
                  : singFullCard(activeCard)
              }
              disabled={voice.isLoading || voice.isRecording}
              className="inline-flex min-h-[48px] items-center justify-center gap-1.5 rounded-xl bg-[#1F6FEB] px-3 text-xs font-bold text-white transition-colors hover:bg-[#0A2A66] disabled:opacity-60 sm:min-h-[50px] sm:px-4 sm:text-sm"
            >
              <Music className="h-4 w-4 shrink-0" />
              <span>{voice.isSpeaking || voice.isPlayingMusic ? 'Pause' : 'Sing rhyme'}</span>
            </button>

            {activeMelodyPreset && (
              <button
                type="button"
                onClick={() =>
                  voice.isPlayingMusic && !voice.isSpeaking
                    ? voice.stopAudio()
                    : voice.playMelodyOnly(
                        activeMelodyPreset.id,
                        `Playing the tune for "${activeCard.title}". Sing along with the gentle music!`
                      )
                }
                disabled={voice.isLoading || voice.isRecording}
                className="inline-flex min-h-[48px] items-center justify-center gap-1.5 rounded-xl border-2 border-[#187A41] bg-[#E3F6EA] px-3 text-xs font-bold text-[#187A41] transition-colors hover:bg-[#d2f0dd] disabled:opacity-60 sm:min-h-[50px] sm:px-4 sm:text-sm"
              >
                <Volume2 className="h-4 w-4 shrink-0" />
                <span>{voice.isPlayingMusic && !voice.isSpeaking ? 'Stop tune' : 'Play tune'}</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {activeCard.optionalNote && (
        <p className="mt-3 rounded-2xl bg-[#F5F8FC] px-4 py-2.5 text-xs font-medium text-[#4A5B78] sm:text-sm">
          Circle Time Idea: {activeCard.optionalNote}
        </p>
      )}

      {/* Embedded Interactive Play Widget (when applicable) */}
      {renderInteractiveWidget()}

      {/* Stanza-by-Stanza Reader Cards */}
      <div className="mt-4 space-y-3.5">
        {activeCard.stanzas.map((stanza, idx) => {
          const isActive = activeStanzaIdx === idx;
          return (
            <div
              key={`${activeCard.id}-stanza-${idx}`}
              className={`rounded-2xl border-2 p-4 transition-colors sm:p-5 ${
                isActive
                  ? 'border-[#1F6FEB] bg-[#F5F8FC]'
                  : 'border-[#E3EEFF] bg-white'
              }`}
            >
              <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
                <span className="text-[11px] font-bold uppercase tracking-wide text-[#4A5B78]">
                  {stanza.label || (activeCard.stanzas.length > 1 ? `Verse ${idx + 1}` : 'Rhyme & Song')}
                </span>
                <button
                  type="button"
                  onClick={() => singCardStanza(activeCard, idx)}
                  disabled={voice.isLoading || voice.isRecording}
                  className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-[#1F6FEB] bg-white px-3 text-xs font-bold text-[#0A2A66] hover:bg-[#E3EEFF] disabled:opacity-60"
                >
                  <Music className="h-3.5 w-3.5 text-[#1F6FEB]" />
                  Sing part
                </button>
              </div>

              <div
                className="space-y-1 text-base leading-relaxed font-semibold text-[#10213F] sm:text-lg"
                style={{ fontFamily: dyslexiaFont ? 'var(--font-dyslexia)' : 'var(--font-toddler)' }}
              >
                {stanza.lines.map((line, lineIdx) => (
                  <p key={lineIdx}>{interpolateName(line, childName)}</p>
                ))}
              </div>

              {stanza.actionCue && (
                <div className="mt-4 flex items-start gap-2.5 rounded-2xl bg-[#E3F6EA] px-4 py-3 text-sm font-semibold text-[#187A41]">
                  <Hand className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>Fingerplay &amp; Movement: {interpolateName(stanza.actionCue, childName)}</span>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Footer Actions */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 pt-2">
        <button
          type="button"
          onClick={finishRhymeReward}
          className={`inline-flex min-h-[56px] items-center gap-2 rounded-2xl bg-[#187A41] px-6 text-base font-bold text-white hover:bg-[#136033] ${
            reduceMotion ? '' : 'transition-transform active:scale-[0.99]'
          }`}
        >
          <Sparkles className="h-5 w-5" />
          We sang it! Grow my garden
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
