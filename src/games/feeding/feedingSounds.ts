import { playNote } from '../../core/audio/sound';

/*
 * The sounds only the feeding game has. The star chime after eating and the
 * soft "uh-uh" for the wrong food are the shared sounds in core/audio/gameSounds.ts.
 */

/** A tiny soft "pop" when a food is picked up. */
export function playPickUpSound(): void {
  playNote(500, { glideToFrequency: 750, durationSeconds: 0.12, volume: 0.07 });
}

/** "Nom, nom, nom": three low, round blips while the animal chews. */
export function playEatingSound(): void {
  [0, 0.22, 0.44].forEach((delaySeconds, index) => {
    playNote(index % 2 === 0 ? 220 : 196, {
      waveform: 'triangle',
      glideToFrequency: 150,
      durationSeconds: 0.16,
      delaySeconds,
      volume: 0.13,
    });
  });
}
