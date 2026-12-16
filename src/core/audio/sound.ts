/*
 * Every sound in the app is synthesized with the Web Audio API,
 * so no audio files have to be shipped.
 *
 * Game sounds are kept quiet and gentle: soft sine tones, low volumes,
 * short and never shrill. The piano is the only game that is meant to be loud.
 * The background music (backgroundMusic.ts) is quieter still.
 */

export interface ToneOptions {
  waveform?: OscillatorType;
  /** 0 (silent) to 1 (full volume). */
  volume?: number;
}

/** Stops a tone that was started with `startTone`. */
export type StopTone = () => void;

const ATTACK_SECONDS = 0.01;
const RELEASE_SECONDS = 0.25;

/**
 * The loudness of the whole app, from 0 (silent) to 1.
 * Every sound goes through it, so this is the one place to make the app quieter or louder.
 */
const MASTER_VOLUME = 0.45;

let audioContext: AudioContext | null = null;
let masterVolume: GainNode | null = null;

function getAudioContext(): AudioContext {
  audioContext ??= new AudioContext();
  // Browsers keep audio suspended until the user has interacted with the page.
  if (audioContext.state === 'suspended') {
    void audioContext.resume();
  }
  return audioContext;
}

/** All sounds are connected to this node instead of directly to the speakers. */
function getMasterVolume(context: AudioContext): GainNode {
  if (!masterVolume) {
    masterVolume = context.createGain();
    masterVolume.gain.value = MASTER_VOLUME;
    masterVolume.connect(context.destination);
  }
  return masterVolume;
}

/** The frequency in Hz of a MIDI note number (60 = middle C, 69 = A at 440 Hz). */
export function midiToFrequency(midiNote: number): number {
  return 440 * 2 ** ((midiNote - 69) / 12);
}

/**
 * Starts a tone that keeps sounding (slowly getting quieter, like a piano)
 * until the returned function is called.
 */
export function startTone(frequency: number, { waveform = 'triangle', volume = 0.3 }: ToneOptions = {}): StopTone {
  const context = getAudioContext();
  const { oscillator, gain } = createVoice(context, frequency, waveform);
  const now = context.currentTime;

  gain.gain.setValueAtTime(0, now);
  gain.gain.linearRampToValueAtTime(volume, now + ATTACK_SECONDS);
  gain.gain.setTargetAtTime(volume * 0.4, now + ATTACK_SECONDS, 0.6);
  oscillator.start(now);

  return function stopTone() {
    const stopTime = context.currentTime;
    gain.gain.cancelScheduledValues(stopTime);
    gain.gain.setValueAtTime(gain.gain.value, stopTime);
    gain.gain.linearRampToValueAtTime(0, stopTime + RELEASE_SECONDS);
    oscillator.stop(stopTime + RELEASE_SECONDS);
  };
}

export interface NoteOptions extends ToneOptions {
  /** How long the note sounds, fade-out included. */
  durationSeconds?: number;
  /** Wait this long before the note starts, to play little melodies. */
  delaySeconds?: number;
  /** Let the pitch slide to this frequency during the note, e.g. for a "pop" or a sigh. */
  glideToFrequency?: number;
  /** Play through this channel (see `createChannel`) instead of straight to the master volume. */
  channel?: AudioNode;
}

/**
 * Plays one short note that fades out by itself, e.g. as feedback in a game.
 * The defaults give a soft, quiet sine tone.
 */
export function playNote(
  frequency: number,
  { waveform = 'sine', volume = 0.12, durationSeconds = 0.25, delaySeconds = 0, glideToFrequency, channel }: NoteOptions = {},
): void {
  const context = getAudioContext();
  const { oscillator, gain } = createVoice(context, frequency, waveform, channel);
  const start = context.currentTime + delaySeconds;
  const end = start + durationSeconds;

  if (glideToFrequency) {
    oscillator.frequency.setValueAtTime(frequency, start);
    oscillator.frequency.exponentialRampToValueAtTime(glideToFrequency, end);
  }

  // A soft start (no click), then a smooth fade to silence.
  gain.gain.setValueAtTime(0, start);
  gain.gain.linearRampToValueAtTime(volume, start + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, end);

  oscillator.start(start);
  oscillator.stop(end + 0.05);
}

/**
 * A volume control for a group of sounds, between them and the master volume.
 * The background music uses one, so it can fade in and out on its own.
 */
export function createChannel(volume: number): GainNode {
  const context = getAudioContext();
  const channel = context.createGain();
  channel.gain.value = volume;
  channel.connect(getMasterVolume(context));
  return channel;
}

/** The audio clock in seconds. Sounds are timed against it, not against `Date.now()`. */
export function getAudioTime(): number {
  return getAudioContext().currentTime;
}

/**
 * Browsers only allow sound after the user has clicked, tapped or pressed a key.
 * Calls `callback` right away if that has already happened, otherwise on the first interaction.
 */
export function whenAudioIsAllowed(callback: () => void): void {
  if (navigator.userActivation?.hasBeenActive) {
    callback();
    return;
  }
  const onFirstInteraction = () => {
    window.removeEventListener('pointerdown', onFirstInteraction);
    window.removeEventListener('keydown', onFirstInteraction);
    callback();
  };
  window.addEventListener('pointerdown', onFirstInteraction);
  window.addEventListener('keydown', onFirstInteraction);
}

function createVoice(context: AudioContext, frequency: number, waveform: OscillatorType, channel?: AudioNode) {
  const oscillator = context.createOscillator();
  oscillator.type = waveform;
  oscillator.frequency.value = frequency;

  const gain = context.createGain();
  oscillator.connect(gain).connect(channel ?? getMasterVolume(context));
  return { oscillator, gain };
}
