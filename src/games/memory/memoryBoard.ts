import { shuffle } from '../../core/random';

/** One card on the table. Two cards share each picture. */
export interface MemoryCard {
  /** Unique per card, also for the two cards of a pair. */
  id: number;
  picture: string;
}

/**
 * The pictures on the cards. They are easy to tell apart by shape and color,
 * and need no translation. Stars are left out: they are the reward.
 */
const PICTURES = [
  '🍎', '🍌', '🍐', '🍓', '🐶', '🐱', '🐮', '🐭',
  '🐟', '🦆', '🐸', '🌸', '🚗', '⛵', '🌙', '🎈',
];

/**
 * How many pairs each board of a round has. The boards get bigger, and the
 * number of boards is the number of stars to collect in a round.
 */
export const PAIRS_PER_BOARD = [3, 4, 4, 6, 6];

/** A shuffled board with `pairCount` pairs of different pictures. */
export function createBoard(pairCount: number): MemoryCard[] {
  const pictures = shuffle(PICTURES).slice(0, pairCount);
  const cards = pictures.flatMap((picture) => [picture, picture]);
  return shuffle(cards).map((picture, index) => ({ id: index, picture }));
}

/**
 * Rows and columns for a board, as square as possible but wider than tall,
 * because screens are wider than tall. 6 cards: 3×2, 8: 4×2, 12: 4×3.
 */
export function getBoardLayout(cardCount: number): { columns: number; rows: number } {
  const rows = cardCount <= 8 ? 2 : 3;
  return { columns: Math.ceil(cardCount / rows), rows };
}
