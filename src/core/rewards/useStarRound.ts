import { useCallback, useEffect, useRef, useState } from 'react';
import { playCelebrationSound, playStarSound } from '../audio/gameSounds';

const CELEBRATION_MILLISECONDS = 2500;

/**
 * Collects a star for every solved task. When `starsPerRound` stars are
 * collected, a celebration plays and the next round starts with zero stars.
 *
 * It also plays the sounds for it, so every game sounds the same:
 * a soft chime for each star, and a little melody for the celebration.
 */
export function useStarRound(starsPerRound = 10) {
  const [stars, setStars] = useState(0);
  const isCelebrating = stars >= starsPerRound;

  const addStar = useCallback(() => setStars((current) => current + 1), []);

  // Play a sound only when a star was added, not when the round starts over at zero.
  const previousStars = useRef(stars);
  useEffect(() => {
    if (stars > previousStars.current) {
      playStarSound();
      if (stars === starsPerRound) playCelebrationSound();
    }
    previousStars.current = stars;
  }, [stars, starsPerRound]);

  useEffect(() => {
    if (!isCelebrating) return;

    const timer = setTimeout(() => setStars(0), CELEBRATION_MILLISECONDS);
    return () => clearTimeout(timer);
  }, [isCelebrating]);

  return { stars, starsPerRound, addStar, isCelebrating };
}
