import type { GameDefinition } from './GameDefinition';
import { mathGame } from './math';
import { typingGame } from './typing';
import { drawingGame } from './drawing';
import { pianoGame } from './piano';
import { memoryGame } from './memory';
import { feedingGame } from './feeding';

/**
 * All games, in the order they appear on the home screen.
 * To add a game: create a folder next to the others and add it here.
 */
export const games: GameDefinition[] = [mathGame, typingGame, drawingGame, pianoGame, memoryGame, feedingGame];

export function findGame(gameId: string): GameDefinition | undefined {
  return games.find((game) => game.id === gameId);
}
