import type { Translations } from '../../core/i18n/locale';

export interface PianoKey {
  /** Semitones above C: 0 = C, 1 = C sharp, ..., 11 = B (German: H). */
  semitone: number;
  isBlack: boolean;
  /**
   * The computer key that plays this note, as a layout-independent key position
   * (KeyboardEvent.code). The keys form a piano-like shape on any keyboard:
   * white notes on the middle letter row, black notes on the row above.
   */
  keyboardCode: string;
  /** White keys get a color each, so children can recognize notes without reading. */
  color?: string;
}

/** One octave with all twelve notes, from C to B. */
export const PIANO_KEYS: PianoKey[] = [
  { semitone: 0, isBlack: false, keyboardCode: 'KeyA', color: '#E07A5F' },
  { semitone: 1, isBlack: true, keyboardCode: 'KeyW' },
  { semitone: 2, isBlack: false, keyboardCode: 'KeyS', color: '#EE9A4D' },
  { semitone: 3, isBlack: true, keyboardCode: 'KeyE' },
  { semitone: 4, isBlack: false, keyboardCode: 'KeyD', color: '#F2C14E' },
  { semitone: 5, isBlack: false, keyboardCode: 'KeyF', color: '#8DB580' },
  { semitone: 6, isBlack: true, keyboardCode: 'KeyT' },
  { semitone: 7, isBlack: false, keyboardCode: 'KeyG', color: '#5FA8A0' },
  { semitone: 8, isBlack: true, keyboardCode: 'KeyY' },
  { semitone: 9, isBlack: false, keyboardCode: 'KeyH', color: '#6C8EBF' },
  { semitone: 10, isBlack: true, keyboardCode: 'KeyU' },
  { semitone: 11, isBlack: false, keyboardCode: 'KeyJ', color: '#9C7BB5' },
];

/** MIDI number of the lowest key: middle C. */
export const LOWEST_MIDI_NOTE = 60;

/** Note names, indexed by semitone. German names differ from English ones (e.g. H instead of B). */
export const noteNames: Translations<string[]> = {
  de: ['C', 'Cis', 'D', 'Dis', 'E', 'F', 'Fis', 'G', 'Gis', 'A', 'Ais', 'H'],
};
