import { midiToFrequency, playNote } from './sound';

/*
 * The shared sounds of all games and of the navigation.
 *
 * They are meant to be heard again and again, so they are all quiet,
 * short, soft sine tones in a friendly key (C major). No buzzers, no
 * shrill high notes. To make everything quieter, change MASTER_VOLUME
 * in sound.ts; to change one sound, change its volume here.
 */

/** A rising scale (C major pentatonic). It sounds nice in any order, so steps can't sound wrong. */
const PENTATONIC_STEPS = [60, 62, 64, 67, 69, 72, 74, 76, 79, 81];

/** A tiny, soft tick: a button was pressed, a card turned over. */
export function playTapSound(): void {
  playNote(880, { glideToFrequency: 660, durationSeconds: 0.08, volume: 0.05 });
}

/** One note of a rising scale, e.g. for each right letter of a word. */
export function playStepSound(step: number): void {
  const midiNote = PENTATONIC_STEPS[Math.min(step, PENTATONIC_STEPS.length - 1)];
  playNote(midiToFrequency(midiNote), { durationSeconds: 0.3, volume: 0.07 });
}

/** Two notes going up: something fits, e.g. a pair was found. */
export function playCorrectSound(): void {
  playNote(midiToFrequency(72), { durationSeconds: 0.25, volume: 0.07 });
  playNote(midiToFrequency(76), { delaySeconds: 0.12, durationSeconds: 0.4, volume: 0.07 });
}

/** A star is earned: a bright, soft two-note chime. Played by StarProgress. */
export function playStarSound(): void {
  playNote(midiToFrequency(79), { durationSeconds: 0.3, volume: 0.07 });
  playNote(midiToFrequency(84), { delaySeconds: 0.1, durationSeconds: 0.6, volume: 0.07 });
}

/** A soft, friendly "uh-uh": two notes going down, not a harsh buzzer. */
export function playMistakeSound(): void {
  playNote(midiToFrequency(67), { durationSeconds: 0.2, volume: 0.06 });
  playNote(midiToFrequency(64), {
    delaySeconds: 0.2,
    durationSeconds: 0.3,
    volume: 0.06,
    glideToFrequency: midiToFrequency(62),
  });
}

/**
 * A full round is done: a gentle arpeggio up to a soft chord.
 * It starts a moment later, so it follows the star chime instead of covering it.
 */
export function playCelebrationSound(): void {
  const startSeconds = 0.6;
  [60, 64, 67, 72].forEach((midiNote, index) => {
    playNote(midiToFrequency(midiNote), { delaySeconds: startSeconds + index * 0.15, durationSeconds: 0.5, volume: 0.06 });
  });
  for (const midiNote of [72, 76, 79]) {
    playNote(midiToFrequency(midiNote), { delaySeconds: startSeconds + 0.65, durationSeconds: 1.2, volume: 0.05 });
  }
}

/** A soft swoosh up: a game opens. */
export function playOpenPageSound(): void {
  playNote(392, { glideToFrequency: 784, durationSeconds: 0.22, volume: 0.06 });
}

/** A soft swoosh down: back to the home screen. */
export function playClosePageSound(): void {
  playNote(784, { glideToFrequency: 392, durationSeconds: 0.22, volume: 0.06 });
}

/** A soft sweep down with a little bounce at the end: the drawing is wiped clean. */
export function playClearSound(): void {
  playNote(880, { glideToFrequency: 220, durationSeconds: 0.35, volume: 0.05 });
  playNote(midiToFrequency(60), { delaySeconds: 0.3, durationSeconds: 0.25, volume: 0.05 });
}
