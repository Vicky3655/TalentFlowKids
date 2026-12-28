export type LearnerAgeBand = '2-3' | '4-5' | '6+';

export interface FamilyAccount {
  id: string;
  parentName: string;
  email: string;
  childName: string;
  ageBand: LearnerAgeBand;
  dailyLimitMinutes: number;
  autoSpeak: boolean;
  reduceMotion: boolean;
  dyslexiaFont: boolean;
  signedIn: boolean;
  createdAt: string;
}

export interface LearningStats {
  completedCountingSheets: string[];
  exploredRhymes: string[];
  completedWatchScenes: string[];
  gardenSeeds: number;
  lastUpdatedAt: string;
}

const ACCOUNT_STORAGE_KEY = 'talent_farm_account_v1';
const STATS_STORAGE_KEY = 'talent_farm_learning_stats_v1';
export const TRACED_LETTERS_STORAGE_KEY = 'talent_farm_traced_letters_v1';

export function loadAccount(): FamilyAccount | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(ACCOUNT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<FamilyAccount>;
    if (!parsed || typeof parsed.childName !== 'string' || typeof parsed.email !== 'string') {
      return null;
    }
    return {
      id: parsed.id || 'family-1',
      parentName: parsed.parentName || 'Parent',
      email: parsed.email,
      childName: parsed.childName || 'Mia',
      ageBand: parsed.ageBand === '4-5' || parsed.ageBand === '6+' ? parsed.ageBand : '2-3',
      dailyLimitMinutes:
        typeof parsed.dailyLimitMinutes === 'number' ? parsed.dailyLimitMinutes : 30,
      autoSpeak: Boolean(parsed.autoSpeak),
      reduceMotion: Boolean(parsed.reduceMotion),
      dyslexiaFont: Boolean(parsed.dyslexiaFont),
      signedIn: parsed.signedIn !== false,
      createdAt: parsed.createdAt || new Date().toISOString(),
    };
  } catch {
    return null;
  }
}

export function saveAccount(account: FamilyAccount): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(ACCOUNT_STORAGE_KEY, JSON.stringify(account));
  } catch {
    // Ignore storage quota issues
  }
}

export function updateAccountSettings(
  patch: Partial<
    Pick<
      FamilyAccount,
      'childName' | 'dailyLimitMinutes' | 'autoSpeak' | 'reduceMotion' | 'dyslexiaFont'
    >
  >
): FamilyAccount | null {
  const current = loadAccount();
  if (!current) return null;
  const next: FamilyAccount = { ...current, ...patch };
  saveAccount(next);
  return next;
}

export function signOutAccount(): FamilyAccount | null {
  const current = loadAccount();
  if (!current) return null;
  const next: FamilyAccount = { ...current, signedIn: false };
  saveAccount(next);
  return next;
}

export function signInReturningAccount(): FamilyAccount | null {
  const current = loadAccount();
  if (!current) return null;
  const next: FamilyAccount = { ...current, signedIn: true };
  saveAccount(next);
  return next;
}

export function loadLearningStats(): LearningStats {
  if (typeof window === 'undefined') {
    return {
      completedCountingSheets: [],
      exploredRhymes: [],
      completedWatchScenes: [],
      gardenSeeds: 2,
      lastUpdatedAt: new Date().toISOString(),
    };
  }
  try {
    const raw = window.localStorage.getItem(STATS_STORAGE_KEY);
    if (!raw) {
      return {
        completedCountingSheets: [],
        exploredRhymes: [],
        completedWatchScenes: [],
        gardenSeeds: 2,
        lastUpdatedAt: new Date().toISOString(),
      };
    }
    const parsed = JSON.parse(raw) as Partial<LearningStats>;
    return {
      completedCountingSheets: Array.isArray(parsed.completedCountingSheets)
        ? parsed.completedCountingSheets
        : [],
      exploredRhymes: Array.isArray(parsed.exploredRhymes) ? parsed.exploredRhymes : [],
      completedWatchScenes: Array.isArray(parsed.completedWatchScenes)
        ? parsed.completedWatchScenes
        : [],
      gardenSeeds:
        typeof parsed.gardenSeeds === 'number'
          ? Math.max(1, Math.min(5, parsed.gardenSeeds))
          : 2,
      lastUpdatedAt: parsed.lastUpdatedAt || new Date().toISOString(),
    };
  } catch {
    return {
      completedCountingSheets: [],
      exploredRhymes: [],
      completedWatchScenes: [],
      gardenSeeds: 2,
      lastUpdatedAt: new Date().toISOString(),
    };
  }
}

function saveLearningStats(stats: LearningStats): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STATS_STORAGE_KEY, JSON.stringify(stats));
  } catch {
    // Ignore storage quota issues
  }
}

export function saveGardenSeeds(seeds: number): void {
  const stats = loadLearningStats();
  saveLearningStats({
    ...stats,
    gardenSeeds: Math.max(1, Math.min(5, seeds)),
    lastUpdatedAt: new Date().toISOString(),
  });
}

export function recordCountingSheetDone(sheetId: string): void {
  const stats = loadLearningStats();
  if (stats.completedCountingSheets.includes(sheetId)) return;
  saveLearningStats({
    ...stats,
    completedCountingSheets: [...stats.completedCountingSheets, sheetId],
    lastUpdatedAt: new Date().toISOString(),
  });
}

export function recordRhymeExplored(rhymeId: string): void {
  const stats = loadLearningStats();
  if (stats.exploredRhymes.includes(rhymeId)) return;
  saveLearningStats({
    ...stats,
    exploredRhymes: [...stats.exploredRhymes, rhymeId],
    lastUpdatedAt: new Date().toISOString(),
  });
}

export function recordWatchSceneDone(sceneId: string): void {
  const stats = loadLearningStats();
  if (stats.completedWatchScenes.includes(sceneId)) return;
  saveLearningStats({
    ...stats,
    completedWatchScenes: [...stats.completedWatchScenes, sceneId],
    lastUpdatedAt: new Date().toISOString(),
  });
}

export function loadTracedLettersList(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(TRACED_LETTERS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x) => typeof x === 'string') : [];
  } catch {
    return [];
  }
}
