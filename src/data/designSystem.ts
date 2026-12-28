import mockupPosterImg from '../assets/images/mockup_design_system_poster_1796163050528.jpg';
import mockupAuthHubImg from '../assets/images/mockup_shared_auth_hub_1796163050813.jpg';
import mockupParentGateImg from '../assets/images/mockup_parent_gated_settings_1796163050115.jpg';
import mockupToddlerGardenImg from '../assets/images/mockup_toddler_calm_garden_1796163052186.jpg';
import mockupSecondaryHubImg from '../assets/images/mockup_secondary_mentorship_hub_1796163052224.jpg';
import mockupAccessibilityImg from '../assets/images/mockup_accessibility_calm_tools_1796163051715.jpg';

export interface ColorToken {
  name: string;
  cssVar: string;
  hex: string;
  role: string;
  textColor: string;
  border?: boolean;
}

export interface TypeScaleToken {
  role: string;
  fontFamily: string;
  sizePx: number;
  weight: number;
  sample: string;
  note: string;
}

export interface StimulationProfileSpec {
  id: 'calm' | 'balanced' | 'focus';
  title: string;
  audience: string;
  contrast: string;
  density: string;
  motion: string;
  targets: string;
  sound: string;
}

export type TemplateCategory = 'foundation' | 'student-apps' | 'safety';
export type TemplateKind = 'vector' | 'mockup';

export interface TemplatePlateMeta {
  id: string;
  code: string;
  title: string;
  category: TemplateCategory;
  categoryLabel: string;
  kind: TemplateKind;
  subtitle: string;
  dimensions: string;
  rationale: string;
  keyTokens: string[];
  imageSrc?: string;
}

export const COLOR_TOKENS: ColorToken[] = [
  {
    name: 'Blue 900',
    cssVar: '--tf-blue-900',
    hex: '#0A2A66',
    role: 'Primary structure, mentorship headers, deep focus backdrop',
    textColor: '#FFFFFF',
  },
  {
    name: 'Blue 600',
    cssVar: '--tf-blue-600',
    hex: '#1F6FEB',
    role: 'Primary actions, active skill-tree nodes, selection focus',
    textColor: '#FFFFFF',
  },
  {
    name: 'Blue 100',
    cssVar: '--tf-blue-100',
    hex: '#E3EEFF',
    role: 'Low-stimulation toddler canvas, calm breathing surfaces',
    textColor: '#10213F',
  },
  {
    name: 'Green 700',
    cssVar: '--tf-green-700',
    hex: '#187A41',
    role: 'Mastered skills, mentor approval text, calm confirmation',
    textColor: '#FFFFFF',
  },
  {
    name: 'Green 500',
    cssVar: '--tf-green-500',
    hex: '#3BB873',
    role: 'Tracing paths, breathing ring, progress completion',
    textColor: '#FFFFFF',
  },
  {
    name: 'Green 100',
    cssVar: '--tf-green-100',
    hex: '#E3F6EA',
    role: 'Approved portfolio status tint, reading ruler highlight',
    textColor: '#187A41',
  },
  {
    name: 'Ink',
    cssVar: '--tf-ink',
    hex: '#10213F',
    role: 'Primary display and body typography across all apps',
    textColor: '#FFFFFF',
  },
  {
    name: 'Slate',
    cssVar: '--tf-slate',
    hex: '#4A5B78',
    role: 'Secondary labels, helper guidance, unboxed metadata',
    textColor: '#FFFFFF',
  },
  {
    name: 'Mist',
    cssVar: '--tf-mist',
    hex: '#F5F8FC',
    role: 'Subtle card surfaces, input wells, editorial grid backdrops',
    textColor: '#10213F',
    border: true,
  },
];

export const TYPE_SCALE: TypeScaleToken[] = [
  {
    role: 'Toddler Display',
    fontFamily: 'Andika',
    sizePx: 72,
    weight: 700,
    sample: 'Aa 123',
    note: 'Open counters and single-story glyphs for early readers',
  },
  {
    role: 'Secondary H1',
    fontFamily: 'Plus Jakarta Sans',
    sizePx: 39,
    weight: 700,
    sample: 'Portfolio',
    note: 'Editorial grid headings for mentorship studios (1.25³)',
  },
  {
    role: 'Primary H1',
    fontFamily: 'Plus Jakarta Sans',
    sizePx: 31,
    weight: 700,
    sample: 'Skill tree',
    note: 'Structured navigation milestones (1.25²)',
  },
  {
    role: 'Section Title',
    fontFamily: 'Plus Jakarta Sans',
    sizePx: 25,
    weight: 600,
    sample: 'Fractions, level 4',
    note: 'Module and activity titles (1.25¹)',
  },
  {
    role: 'Body & Caption',
    fontFamily: 'DM Sans / Lexend',
    sizePx: 16,
    weight: 400,
    sample: 'Keep going, you are close.',
    note: 'Base 16px prose paired with 12px unboxed metadata',
  },
];

export const STIMULATION_PROFILES: StimulationProfileSpec[] = [
  {
    id: 'calm',
    title: 'Calm',
    audience: 'Toddlers and sensory-sensitive learners',
    contrast: 'Soft, 4.5:1 minimum',
    density: 'One action per screen',
    motion: 'None',
    targets: '72px minimum',
    sound: 'Off by default',
  },
  {
    id: 'balanced',
    title: 'Balanced',
    audience: 'Most primary learners (ages 6–11)',
    contrast: '4.5:1 minimum',
    density: '3 to 5 items per view',
    motion: '200ms ease',
    targets: '48px minimum',
    sound: 'Soft tap cue',
  },
  {
    id: 'focus',
    title: 'Focus',
    audience: 'Older learners, deep work',
    contrast: '7:1 or higher',
    density: 'Tight, zero decoration',
    motion: 'None',
    targets: '44px minimum',
    sound: 'Off',
  },
];

export const VECTOR_PLATES: TemplatePlateMeta[] = [
  {
    id: 'plate-design-system',
    code: '01',
    title: 'Design System & Three Temperaments',
    category: 'foundation',
    categoryLabel: 'Foundation & Auth',
    kind: 'vector',
    subtitle: 'Blue-white-green token architecture, 1.25 type scale, and temperament tokens',
    dimensions: '1600 × 1000 px',
    rationale:
      'Establishes a single parent brand palette and modular 1.25 typographic ratio that flexes from 72px Andika toddler play cards to crisp 39px editorial portfolio grids.',
    keyTokens: ['#0A2A66 Blue 900', '#1F6FEB Blue 600', '#187A41 Green 700', 'Ratio 1.25'],
  },
  {
    id: 'plate-shared-auth-hub',
    code: '02',
    title: 'Shared Family Auth Hub',
    category: 'foundation',
    categoryLabel: 'Foundation & Auth',
    kind: 'vector',
    subtitle: 'Parent-owned entry, passkey sign-in, and age-banded child profile routing',
    dimensions: '1600 × 1000 px',
    rationale:
      'One family credential unlocks all three apps while keeping children away from passwords. Profiles route automatically to Toddler (2–5), Primary (6–11), or Secondary (12+).',
    keyTokens: ['Passkey First', 'Zero Child Passwords', 'Age-Band Router', 'Locked Parent Area'],
  },
  {
    id: 'plate-parent-gated-settings',
    code: '03',
    title: 'Parent-Gated 5-Step Settings',
    category: 'safety',
    categoryLabel: 'Safety & Accessibility',
    kind: 'vector',
    subtitle: 'Hold-to-unlock gesture, adult verification, explicit save with undo, and auto re-lock',
    dimensions: '1600 × 1000 px',
    rationale:
      'Prevents accidental child exits from toddler or primary spaces. Every external link, purchase, or time limit change requires a 3-second hold and biometric/PIN verification.',
    keyTokens: ['3s Hold Ring', '3-Miss Lockout', '10s Undo Window', '5-Min Auto Re-Lock'],
  },
  {
    id: 'plate-student-dashboards',
    code: '04',
    title: 'Student Dashboards Trio',
    category: 'student-apps',
    categoryLabel: 'Student Apps',
    kind: 'vector',
    subtitle: 'Side-by-side home screens for Mia (Toddler), Leo (Primary), and Ada (Secondary)',
    dimensions: '1600 × 1000 px',
    rationale:
      'Demonstrates the blended minimalist aesthetic: flat gentle botanical cards for Mia, connected skill-tree mastery nodes for Leo, and studio critique cards for Ada.',
    keyTokens: ['28px Calm Radii', 'Skill-Tree Graph', 'Mentor Studio', 'Shared Tokens'],
  },
  {
    id: 'plate-secondary-mentorship-hub',
    code: '05',
    title: 'Secondary Portfolio & Mentorship Hub',
    category: 'student-apps',
    categoryLabel: 'Student Apps',
    kind: 'vector',
    subtitle: 'Editorial project grid, mentor session briefing, and structured approval workflow',
    dimensions: '1600 × 1000 px',
    rationale:
      'Designed for learners aged 12+ preparing real artifacts. High-contrast #0A2A66 session banner anchors a calm white editorial grid with explicit green mentor sign-off.',
    keyTokens: ['Editorial Grid', 'Mentor Sign-Off', 'Critique Notes', 'Zero Gamification Clutter'],
  },
  {
    id: 'plate-stimulation-profiles',
    code: '06',
    title: 'Stimulation Profiles Comparison',
    category: 'safety',
    categoryLabel: 'Safety & Accessibility',
    kind: 'vector',
    subtitle: 'One task adapted across Calm, Balanced, and Focus sensory presets',
    dimensions: '1600 × 1000 px',
    rationale:
      'Allows neurodivergent learners and parents to tune visual contrast, item density, motion curves, touch target sizing, and audio cues without switching platforms.',
    keyTokens: ['72px Calm Targets', '200ms Balanced', '7:1 Focus Contrast', 'Parent-Controlled'],
  },
  {
    id: 'plate-toddler-activities',
    code: '07',
    title: 'Toddler Calm Garden Activities',
    category: 'student-apps',
    categoryLabel: 'Student Apps',
    kind: 'vector',
    subtitle: 'Interactive video pause overlay, numbered letter tracing, and flower counting garden',
    dimensions: '1600 × 1000 px',
    rationale:
      'Combines minimalist flat layout with gentle botanical illustrations. Videos pause cleanly without timelines or autoplay, and wrong counting taps glow softly without penalty.',
    keyTokens: ['No Autoplay', '1-2-3 Stroke Guides', 'Gentle Botanicals', 'Zero Penalty Glow'],
  },
  {
    id: 'plate-accessibility-calm-tools',
    code: '08',
    title: 'Accessibility & Calm-Down Tools',
    category: 'safety',
    categoryLabel: 'Safety & Accessibility',
    kind: 'vector',
    subtitle: 'Lexend reading ruler, zero-distraction Focus Mode, and guided breathing reset',
    dimensions: '1600 × 1000 px',
    rationale:
      'System-wide assistive layers available in every age band—supporting dyslexic readers, hiding timers during deep math work, and offering non-forced breathing pauses.',
    keyTokens: ['Lexend + Ruler', 'Hidden Nav Focus', 'Guided Breathing', 'Global Switches'],
  },
];

export const MOCKUP_PLATES: TemplatePlateMeta[] = [
  {
    id: 'mockup-design-system',
    code: 'M1',
    title: 'Design System Poster Mockup',
    category: 'foundation',
    categoryLabel: 'Foundation & Auth',
    kind: 'mockup',
    subtitle: 'Minimalist Swiss editorial presentation sheet for brand color & type rules',
    dimensions: '16:9 Concept Plate',
    rationale: 'High-level visual overview plate illustrating color chips, typographic hierarchy, and three mode cards.',
    keyTokens: ['Editorial Poster', 'Color Chips', 'Mode Comparison'],
    imageSrc: mockupPosterImg,
  },
  {
    id: 'mockup-auth-hub',
    code: 'M2',
    title: 'Shared Auth Hub Wireframe Mockup',
    category: 'foundation',
    categoryLabel: 'Foundation & Auth',
    kind: 'mockup',
    subtitle: 'Three-screen mobile onboarding flow from family welcome to profile selection',
    dimensions: '16:9 Concept Plate',
    rationale: 'Shows device framing and gentle sprout branding across the shared parent sign-in and child picker.',
    keyTokens: ['Device Wireframe', 'Botanical Icon', 'Profile Picker'],
    imageSrc: mockupAuthHubImg,
  },
  {
    id: 'mockup-parent-gate',
    code: 'M3',
    title: 'Parent-Gated Settings Flow Mockup',
    category: 'safety',
    categoryLabel: 'Safety & Accessibility',
    kind: 'mockup',
    subtitle: 'Five-panel adult verification journey from hold ring to locked confirmation',
    dimensions: '16:9 Concept Plate',
    rationale: 'Visualizes step transitions from #E3EEFF hold ring through PIN keypad and #E3F6EA lock state.',
    keyTokens: ['5-Step Sequence', 'PIN Keypad', 'Lock Confirmation'],
    imageSrc: mockupParentGateImg,
  },
  {
    id: 'mockup-toddler-garden',
    code: 'M4',
    title: 'Toddler Calm Garden Screens Mockup',
    category: 'student-apps',
    categoryLabel: 'Student Apps',
    kind: 'mockup',
    subtitle: 'Blended minimalist mobile frames with gentle potted seedling, apple, and flowers',
    dimensions: '16:9 Concept Plate',
    rationale: 'Demonstrates how soft flat-vector botanical art sits peacefully inside clean sky-blue cards.',
    keyTokens: ['Gentle Illustrations', 'Sky Blue Canvas', '72px Controls'],
    imageSrc: mockupToddlerGardenImg,
  },
  {
    id: 'mockup-secondary-hub',
    code: 'M5',
    title: 'Secondary Mentorship Hub Mockup',
    category: 'student-apps',
    categoryLabel: 'Student Apps',
    kind: 'mockup',
    subtitle: 'Clean desktop portfolio workspace anchored by deep navy mentor session header',
    dimensions: '16:9 Concept Plate',
    rationale: 'Fills the missing secondary hub slot with crisp white project cards and mentor scheduling.',
    keyTokens: ['Desktop Studio', 'Mentor Header', '4-Column Grid'],
    imageSrc: mockupSecondaryHubImg,
  },
  {
    id: 'mockup-accessibility-tools',
    code: 'M6',
    title: 'Accessibility & Calm Tools Mockup',
    category: 'safety',
    categoryLabel: 'Safety & Accessibility',
    kind: 'mockup',
    subtitle: 'Three assistive UI panels for reading ruler, dark Focus Mode, and breathing reset',
    dimensions: '16:9 Concept Plate',
    rationale: 'Highlights contrast polarity shifts between pale paper reading, deep navy focus, and sky calm.',
    keyTokens: ['Reading Ruler', 'Deep Navy Focus', 'Breathing Circles'],
    imageSrc: mockupAccessibilityImg,
  },
];

export const ALL_PLATES: TemplatePlateMeta[] = [...VECTOR_PLATES, ...MOCKUP_PLATES];

export function generateTokensCss(): string {
  return `/* Talent Farm Design System Tokens — Generated Export */
:root {
  /* Core Palette */
  --tf-blue-900: #0A2A66;
  --tf-blue-600: #1F6FEB;
  --tf-blue-100: #E3EEFF;
  --tf-green-700: #187A41;
  --tf-green-500: #3BB873;
  --tf-green-100: #E3F6EA;
  --tf-ink: #10213F;
  --tf-slate: #4A5B78;
  --tf-mist: #F5F8FC;
  --tf-white: #FFFFFF;

  /* Typography */
  --tf-font-display: "Plus Jakarta Sans", -apple-system, sans-serif;
  --tf-font-body: "DM Sans", -apple-system, sans-serif;
  --tf-font-toddler: "Andika", sans-serif;
  --tf-font-dyslexia: "Lexend", sans-serif;
  --tf-font-mono: "JetBrains Mono", monospace;

  /* Type Scale (1.25 Ratio) */
  --tf-text-toddler: 4.5rem;   /* 72px */
  --tf-text-secondary: 2.4375rem; /* 39px */
  --tf-text-primary-h1: 1.9375rem; /* 31px */
  --tf-text-title: 1.5625rem;  /* 25px */
  --tf-text-body: 1rem;        /* 16px */
  --tf-text-caption: 0.75rem;  /* 12px */

  /* Radii & Touch Targets */
  --tf-radius-toddler: 28px;
  --tf-radius-card: 16px;
  --tf-radius-control: 10px;
  --tf-target-calm: 72px;
  --tf-target-balanced: 48px;
  --tf-target-focus: 44px;
}
`;
}
