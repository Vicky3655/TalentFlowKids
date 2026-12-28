export type RiddleVisualKind =
  | 'piano'
  | 'teapot'
  | 'glove'
  | 'kite'
  | 'egg'
  | 'traffic-light'
  | 'penguin'
  | 'rainbow'
  | 'frog'
  | 'carrot'
  | 'broccoli'
  | 'balloon'
  | 'turtle'
  | 'rooster'
  | 'strawberry'
  | 'umbrella'
  | 'cloud'
  | 'sunflower'
  | 'apple'
  | 'moon'
  | 'cup'
  | 'hat'
  | 'shoe'
  | 'fish'
  | 'bread'
  | 'clock'
  | 'lamp'
  | 'bell'
  | 'leaf'
  | 'coin'
  | 'letter-tile'
  | 'book'
  | 'water'
  | 'fire'
  | 'star'
  | 'music'
  | 'animal'
  | 'food'
  | 'home'
  | 'body'
  | 'person'
  | 'vehicle'
  | 'time'
  | 'tool'
  | 'nature';

export interface RiddleOption {
  id: string;
  label: string;
  visual: RiddleVisualKind;
}

export interface BookRiddle {
  id: string;
  weekNumber: number; // 1 to 48 (6 riddles per week = 288 total)
  bookNumber: number; // 1 to 288
  categoryLabel: string;
  question: string;
  clue: string;
  secondClue: string;
  answerId: string;
  answerLabel: string;
  successLine: string;
  options: [RiddleOption, RiddleOption, RiddleOption];
}

export interface RawRiddleSeed {
  bookNumber: number;
  category: string;
  question: string;
  clue: string;
  secondClue: string;
  answerLabel: string;
  visual: RiddleVisualKind;
  distractors: [
    { label: string; visual: RiddleVisualKind },
    { label: string; visual: RiddleVisualKind }
  ];
  successLine: string;
}

export interface RiddleWeekPack {
  weekNumber: number;
  id: string;
  title: string;
  subtitle: string;
  startBookNumber: number;
  endBookNumber: number;
}

export const RIDDLES_PER_WEEK = 6;
export const TOTAL_WEEKS = 48;

const WEEK_THEMES: string[] = [
  'Curious Beginnings',
  'Everyday Wonders',
  'Wordplay & Letters',
  'Home & Helpers',
  'Outdoor Adventures',
  'Clever Thinkers',
  'Animal Pals',
  'Playful Puzzles',
  'Kitchen & Treats',
  'Sky & Weather',
  'Time & Seasons',
  'Sound & Music',
  'Nature Explorers',
  'Tricky Words',
  'Cozy Rooms',
  'Family & Friends',
  'Brainy Basics',
  'Silly Riddles',
  'Garden & Trees',
  'Smart Shapes',
  'Busy Days',
  'Sweet Snacks',
  'Bright Skies',
  'Clever Letters',
  'Wild Creatures',
  'Water & Waves',
  'Sun & Shadows',
  'School & Books',
  'Words Within Words',
  'Morning Time',
  'Rain & Shine',
  'Playtime Toys',
  'Hidden Clues',
  'Animal Tricks',
  'Sparkling Skies',
  'Alphabet Magic',
  'Cozy Home',
  'Speed & Motion',
  'Garden Friends',
  'Funny Wordplay',
  'Nature Mysteries',
  'Desert & Ocean',
  'Pencil & Music',
  'Mail & Numbers',
  'Sky & Crown',
  'Buzzing & Time',
  'River & Seasons',
  'Grand Finale',
];

export const RIDDLE_WEEKS: RiddleWeekPack[] = Array.from(
  { length: TOTAL_WEEKS },
  (_, index) => {
    const weekNumber = index + 1;
    const startBookNumber = index * RIDDLES_PER_WEEK + 1;
    const endBookNumber = weekNumber * RIDDLES_PER_WEEK;
    return {
      weekNumber,
      id: `week-${weekNumber}`,
      title: `Week ${weekNumber}: ${WEEK_THEMES[index] || 'Riddle Adventure'}`,
      subtitle: `Riddles #${startBookNumber}–#${endBookNumber}`,
      startBookNumber,
      endBookNumber,
    };
  }
);

function slugifyId(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'item';
}

export function buildBookRiddle(seed: RawRiddleSeed): BookRiddle {
  const weekNumber = Math.ceil(seed.bookNumber / RIDDLES_PER_WEEK);
  const answerId = `ans-${seed.bookNumber}-${slugifyId(seed.answerLabel)}`;
  const d1Id = `opt-${seed.bookNumber}-a-${slugifyId(seed.distractors[0].label)}`;
  const d2Id = `opt-${seed.bookNumber}-b-${slugifyId(seed.distractors[1].label)}`;

  const answerOption: RiddleOption = {
    id: answerId,
    label: seed.answerLabel,
    visual: seed.visual,
  };
  const d1: RiddleOption = {
    id: d1Id,
    label: seed.distractors[0].label,
    visual: seed.distractors[0].visual,
  };
  const d2: RiddleOption = {
    id: d2Id,
    label: seed.distractors[1].label,
    visual: seed.distractors[1].visual,
  };

  // Deterministic option placement so the correct answer rotates cleanly
  const slot = seed.bookNumber % 3;
  const options: [RiddleOption, RiddleOption, RiddleOption] =
    slot === 0
      ? [answerOption, d1, d2]
      : slot === 1
      ? [d1, answerOption, d2]
      : [d1, d2, answerOption];

  return {
    id: `bz-${seed.bookNumber}`,
    weekNumber,
    bookNumber: seed.bookNumber,
    categoryLabel: `${seed.category} #${seed.bookNumber}`,
    question: seed.question,
    clue: seed.clue,
    secondClue: seed.secondClue,
    answerId,
    answerLabel: seed.answerLabel,
    successLine: seed.successLine,
    options,
  };
}

export type AwardTierId =
  | 'golden-owl'
  | 'starlight-clover'
  | 'sunny-sprout'
  | 'curious-gardener';

export interface GradeAwardResult {
  tierId: AwardTierId;
  letterGrade: 'A+' | 'A' | 'B+' | 'B';
  awardTitle: string;
  starsEarned: number;
  maxStars: number;
  firstTryCount: number;
  totalQuestions: number;
  cluesUsed: number;
  teacherPraise: string;
}

export function computeRiddleGrade(
  starsEarned: number,
  totalQuestions: number,
  firstTryCount: number,
  cluesUsed: number,
  childName: string
): GradeAwardResult {
  const maxStars = totalQuestions * 3;
  const pct = maxStars > 0 ? Math.round((starsEarned / maxStars) * 100) : 0;

  if (pct >= 88) {
    return {
      tierId: 'golden-owl',
      letterGrade: 'A+',
      awardTitle: 'Golden Owl Trophy',
      starsEarned,
      maxStars,
      firstTryCount,
      totalQuestions,
      cluesUsed,
      teacherPraise: `Bravo, ${childName}! You solved ${firstTryCount} on your very first try and earned an A+ Golden Owl Trophy from Ms. Clover!`,
    };
  }
  if (pct >= 72) {
    return {
      tierId: 'starlight-clover',
      letterGrade: 'A',
      awardTitle: 'Starlight Clover Medal',
      starsEarned,
      maxStars,
      firstTryCount,
      totalQuestions,
      cluesUsed,
      teacherPraise: `Wonderful thinking, ${childName}! You earned an A and the Starlight Clover Medal for bright riddle solving!`,
    };
  }
  if (pct >= 55) {
    return {
      tierId: 'sunny-sprout',
      letterGrade: 'B+',
      awardTitle: 'Sunny Sprout Ribbon',
      starsEarned,
      maxStars,
      firstTryCount,
      totalQuestions,
      cluesUsed,
      teacherPraise: `Great listening, ${childName}! Using clues helped you grow your brain—here is your B+ Sunny Sprout Ribbon!`,
    };
  }
  return {
    tierId: 'curious-gardener',
    letterGrade: 'B',
    awardTitle: 'Curious Gardener Badge',
    starsEarned,
    maxStars,
    firstTryCount,
    totalQuestions,
    cluesUsed,
    teacherPraise: `Hooray for sticking with every single riddle, ${childName}! Ms. Clover is proud to award you the Curious Gardener Badge!`,
  };
}
