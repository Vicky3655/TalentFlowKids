import { RIDDLES_PART_1 } from './riddlesPart1';
import { RIDDLES_PART_2 } from './riddlesPart2';
import { BookRiddle, buildBookRiddle } from './riddleTypes';

export * from './riddleTypes';

export const BRAINZILLA_RIDDLES: BookRiddle[] = [
  ...RIDDLES_PART_1,
  ...RIDDLES_PART_2,
].map(buildBookRiddle);

export function getRiddlesForWeek(weekNumber: number): BookRiddle[] {
  return BRAINZILLA_RIDDLES.filter((r) => r.weekNumber === weekNumber);
}
