/** A random whole number from `min` to `max`, both included. */
export function randomInt(min: number, max: number): number {
  return min + Math.floor(Math.random() * (max - min + 1));
}

/** A random item of the list. If possible, it is different from `avoid`. */
export function pickRandom<T>(items: readonly T[], avoid?: T): T {
  const candidates = items.length > 1 ? items.filter((item) => item !== avoid) : items;
  return candidates[randomInt(0, candidates.length - 1)];
}

/** A shuffled copy of the list. The list itself is not changed. */
export function shuffle<T>(items: readonly T[]): T[] {
  const shuffled = [...items];
  // Fisher-Yates: swap every position with a random position at or before it.
  for (let index = shuffled.length - 1; index > 0; index--) {
    const otherIndex = randomInt(0, index);
    [shuffled[index], shuffled[otherIndex]] = [shuffled[otherIndex], shuffled[index]];
  }
  return shuffled;
}
