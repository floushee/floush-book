import { useCallback, useEffect, useRef, useState } from 'react';
import { midiToFrequency, startTone, type StopTone } from '../../core/audio/sound';
import { LOWEST_MIDI_NOTE } from './pianoKeys';

/**
 * Plays piano notes: a note sounds from `pressNote` until `releaseNote`.
 * Also tells which notes are currently pressed, so the keys can be drawn pressed down.
 */
export function usePianoSound() {
  const stopFunctionsBySemitone = useRef(new Map<number, StopTone>());
  const [pressedSemitones, setPressedSemitones] = useState<ReadonlySet<number>>(new Set());

  const pressNote = useCallback((semitone: number) => {
    const playingNotes = stopFunctionsBySemitone.current;
    if (playingNotes.has(semitone)) return;

    const frequency = midiToFrequency(LOWEST_MIDI_NOTE + semitone);
    playingNotes.set(semitone, startTone(frequency, { volume: 0.35 }));
    setPressedSemitones(new Set(playingNotes.keys()));
  }, []);

  const releaseNote = useCallback((semitone: number) => {
    const playingNotes = stopFunctionsBySemitone.current;
    const stopTone = playingNotes.get(semitone);
    if (!stopTone) return;

    stopTone();
    playingNotes.delete(semitone);
    setPressedSemitones(new Set(playingNotes.keys()));
  }, []);

  const releaseAllNotes = useCallback(() => {
    stopFunctionsBySemitone.current.forEach((stopTone) => stopTone());
    stopFunctionsBySemitone.current.clear();
    setPressedSemitones(new Set());
  }, []);

  // No note may keep sounding after leaving the piano.
  useEffect(() => releaseAllNotes, [releaseAllNotes]);

  return { pressedSemitones, pressNote, releaseNote, releaseAllNotes };
}
