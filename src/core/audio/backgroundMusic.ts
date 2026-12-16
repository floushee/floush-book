import { createChannel, getAudioTime, midiToFrequency, playNote, whenAudioIsAllowed } from './sound';

/*
 * The background music: a slow, quiet music-box lullaby in 3/4 time that loops.
 * It is synthesized like every other sound, so there is no music file.
 *
 * The tune is written down below as note names, bar by bar, so it is easy to
 * read and to change. A scheduler plays it: every 100 ms it hands the notes of
 * the next moment to the audio clock, which plays them exactly in time.
 */

/** The volume the music fades in to. Lower it to make the music quieter. */
const MUSIC_VOLUME = 0.6;
const FADE_IN_SECONDS = 2;
const FADE_OUT_SECONDS = 0.8;

const BEATS_PER_MINUTE = 84;
const BEAT_SECONDS = 60 / BEATS_PER_MINUTE;
const BEATS_PER_BAR = 3;

/** A note name with octave, like 'C4' (middle C) or 'A5', and how many beats it lasts. */
type MelodyNote = [name: string, beats: number];

/* Two phrases of eight bars. Each bar has 3 beats. */
const MELODY: MelodyNote[][] = [
  [['E5', 1], ['G5', 1], ['A5', 1]],
  [['G5', 2], ['E5', 1]],
  [['D5', 1], ['E5', 1], ['G5', 1]],
  [['C5', 3]],
  [['E5', 1], ['G5', 1], ['C6', 1]],
  [['A5', 2], ['G5', 1]],
  [['E5', 1], ['D5', 1], ['E5', 1]],
  [['C5', 3]],

  [['G5', 1], ['A5', 1], ['G5', 1]],
  [['E5', 2], ['C5', 1]],
  [['D5', 1], ['E5', 1], ['D5', 1]],
  [['D5', 3]],
  [['E5', 1], ['G5', 1], ['A5', 1]],
  [['C6', 2], ['A5', 1]],
  [['G5', 1], ['E5', 1], ['D5', 1]],
  [['C5', 3]],
];

/** The low note under each bar. The accompaniment plays it, its fifth and its octave: "oom-pah-pah". */
const BASS_NOTES = ['C3', 'C3', 'G2', 'C3', 'C3', 'F3', 'G2', 'C3', 'C3', 'C3', 'G2', 'G2', 'C3', 'F3', 'G2', 'C3'];

const MELODY_VOLUME = 0.06;
const ACCOMPANIMENT_VOLUME = 0.035;

const SEMITONES_FROM_C: Record<string, number> = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };

/** 'C4' → 60 (middle C), 'A4' → 69. Only plain notes, no sharps or flats: the tune doesn't need them. */
function noteNameToMidi(name: string): number {
  const letter = name[0];
  const octave = Number(name.slice(1));
  return 12 * (octave + 1) + SEMITONES_FROM_C[letter];
}

/** One note to play, at a beat counted from the start of the tune. */
interface MusicEvent {
  beat: number;
  midiNote: number;
  durationSeconds: number;
  volume: number;
  waveform: OscillatorType;
}

const EVENTS = createEvents();
const LOOP_BEATS = MELODY.length * BEATS_PER_BAR;

/* --- Playing --- */

/** How far ahead notes are handed to the audio clock. Longer than the timer interval, so no note is missed. */
const LOOKAHEAD_SECONDS = 0.3;
const SCHEDULER_INTERVAL_MILLISECONDS = 100;

let channel: GainNode | null = null;
let schedulerTimer: ReturnType<typeof setInterval> | undefined;
let stopTimer: ReturnType<typeof setTimeout> | undefined;
/** When the current round of the tune started, on the audio clock. */
let loopStartTime = 0;
let nextEventIndex = 0;
/** Whether the music should play. It may still wait for the first click (see `whenAudioIsAllowed`). */
let isWanted = false;

/** Fades the music in. Calling it while the music plays does nothing. */
export function startBackgroundMusic(): void {
  isWanted = true;
  whenAudioIsAllowed(() => {
    // The first click may come after the music was switched off again.
    if (isWanted) beginPlaying();
  });
}

/** Fades the music out and stops it. */
export function stopBackgroundMusic(): void {
  isWanted = false;
  if (schedulerTimer === undefined || stopTimer !== undefined) return;

  fadeTo(0, FADE_OUT_SECONDS);
  stopTimer = setTimeout(() => {
    clearInterval(schedulerTimer);
    schedulerTimer = undefined;
    stopTimer = undefined;
  }, FADE_OUT_SECONDS * 1000);
}

function beginPlaying() {
  channel ??= createChannel(0);
  fadeTo(MUSIC_VOLUME, FADE_IN_SECONDS);

  // Started again while fading out: keep playing, just fade back in.
  if (stopTimer !== undefined) {
    clearTimeout(stopTimer);
    stopTimer = undefined;
  }
  if (schedulerTimer !== undefined) return;

  loopStartTime = getAudioTime() + 0.1;
  nextEventIndex = 0;
  scheduleNotes();
  schedulerTimer = setInterval(scheduleNotes, SCHEDULER_INTERVAL_MILLISECONDS);
}

/** Hands every note that starts within the lookahead to the audio clock. */
function scheduleNotes() {
  const now = getAudioTime();

  while (true) {
    const event = EVENTS[nextEventIndex];
    const startTime = loopStartTime + event.beat * BEAT_SECONDS;
    if (startTime > now + LOOKAHEAD_SECONDS) break;

    // A note whose time has passed (the browser paused the timer for a while) is skipped,
    // so a late timer never plays many notes at once.
    if (startTime >= now - 0.05) {
      playNote(midiToFrequency(event.midiNote), {
        waveform: event.waveform,
        volume: event.volume,
        durationSeconds: event.durationSeconds,
        delaySeconds: Math.max(0, startTime - now),
        channel: channel ?? undefined,
      });
    }

    nextEventIndex++;
    if (nextEventIndex === EVENTS.length) {
      nextEventIndex = 0;
      loopStartTime += LOOP_BEATS * BEAT_SECONDS;
    }
  }
}

function fadeTo(volume: number, seconds: number) {
  if (!channel) return;
  const now = getAudioTime();
  channel.gain.cancelScheduledValues(now);
  channel.gain.setValueAtTime(channel.gain.value, now);
  channel.gain.linearRampToValueAtTime(volume, now + seconds);
}

/* --- Turning the written tune into timed notes --- */

function createEvents(): MusicEvent[] {
  const events: MusicEvent[] = [];

  MELODY.forEach((bar, barIndex) => {
    let beat = barIndex * BEATS_PER_BAR;
    for (const [name, beats] of bar) {
      events.push({
        beat,
        midiNote: noteNameToMidi(name),
        // A music box: the note rings a little shorter than written, then the next one starts.
        durationSeconds: beats * BEAT_SECONDS * 0.9,
        volume: MELODY_VOLUME,
        waveform: 'sine',
      });
      beat += beats;
    }

    const bass = noteNameToMidi(BASS_NOTES[barIndex]);
    [bass, bass + 7, bass + 12].forEach((midiNote, beatInBar) => {
      events.push({
        beat: barIndex * BEATS_PER_BAR + beatInBar,
        midiNote,
        durationSeconds: BEAT_SECONDS * 1.2,
        volume: beatInBar === 0 ? ACCOMPANIMENT_VOLUME : ACCOMPANIMENT_VOLUME * 0.7,
        waveform: 'triangle',
      });
    });
  });

  return events.sort((first, second) => first.beat - second.beat);
}
