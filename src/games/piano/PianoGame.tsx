import { useRef, type CSSProperties, type PointerEvent } from 'react';
import { useWindowEvent } from '../../core/hooks/useWindowEvent';
import { findKeyLabel, keyboardLayouts } from '../../core/i18n/keyboardLayouts';
import { useTranslation } from '../../core/i18n/locale';
import { noteNames, PIANO_KEYS, type PianoKey } from './pianoKeys';
import { usePianoSound } from './usePianoSound';
import './PianoGame.css';

const WHITE_KEY_COUNT = PIANO_KEYS.filter((key) => !key.isBlack).length;

/** A one-octave piano, played with the mouse, fingers or the computer keyboard. */
export default function PianoGame() {
  const names = useTranslation(noteNames);
  const keyboardLayout = useTranslation(keyboardLayouts);
  const { pressedSemitones, pressNote, releaseNote, releaseAllNotes } = usePianoSound();

  // --- Computer keyboard ---

  useWindowEvent('keydown', (event) => {
    if (event.repeat) return; // Holding a key down should not restart the note.
    const pianoKey = findPianoKeyByCode(event.code);
    if (pianoKey) pressNote(pianoKey.semitone);
  });

  useWindowEvent('keyup', (event) => {
    const pianoKey = findPianoKeyByCode(event.code);
    if (pianoKey) releaseNote(pianoKey.semitone);
  });

  // Key-up events get lost when the window loses focus, so stop everything then.
  useWindowEvent('blur', releaseAllNotes);

  // --- Mouse, pen and fingers ---

  /** Which note each pressed pointer is playing. Several fingers can play at once. */
  const semitoneByPointer = useRef(new Map<number, number>());

  function playNoteWithPointer(pointerId: number, semitone: number) {
    const previousSemitone = semitoneByPointer.current.get(pointerId);
    if (previousSemitone === semitone) return;

    if (previousSemitone !== undefined) releaseNote(previousSemitone);
    pressNote(semitone);
    semitoneByPointer.current.set(pointerId, semitone);
  }

  function handlePointerDown(event: PointerEvent<HTMLButtonElement>, semitone: number) {
    // Touch input normally sticks to the first touched key. Releasing it lets a finger slide over the keys.
    event.currentTarget.releasePointerCapture(event.pointerId);
    playNoteWithPointer(event.pointerId, semitone);
  }

  function handlePointerEnter(event: PointerEvent<HTMLButtonElement>, semitone: number) {
    const isPointerPressed = semitoneByPointer.current.has(event.pointerId);
    if (isPointerPressed) playNoteWithPointer(event.pointerId, semitone);
  }

  function handlePointerUp(event: globalThis.PointerEvent) {
    const semitone = semitoneByPointer.current.get(event.pointerId);
    if (semitone === undefined) return;

    releaseNote(semitone);
    semitoneByPointer.current.delete(event.pointerId);
  }

  // Listen on the whole window: the pointer may be released outside the piano.
  useWindowEvent('pointerup', handlePointerUp);
  useWindowEvent('pointercancel', handlePointerUp);

  return (
    <div className="piano-game">
      <div className="piano" style={{ '--white-key-count': WHITE_KEY_COUNT } as CSSProperties}>
        {PIANO_KEYS.map((pianoKey) => (
          <button
            key={pianoKey.semitone}
            className={getKeyClassName(pianoKey, pressedSemitones.has(pianoKey.semitone))}
            style={getKeyStyle(pianoKey)}
            onPointerDown={(event) => handlePointerDown(event, pianoKey.semitone)}
            onPointerEnter={(event) => handlePointerEnter(event, pianoKey.semitone)}
            // Without this, a long touch would open the context menu.
            onContextMenu={(event) => event.preventDefault()}
            tabIndex={-1}
          >
            {/* White keys carry their color as a painted patch on the lower part. */}
            {!pianoKey.isBlack && <span className="piano-key__color painted" />}
            <span className="piano-key__note-name">{names[pianoKey.semitone]}</span>
            <span className="piano-key__computer-key painted">
              {findKeyLabel(keyboardLayout, pianoKey.keyboardCode)}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

function findPianoKeyByCode(code: string): PianoKey | undefined {
  return PIANO_KEYS.find((key) => key.keyboardCode === code);
}

function getKeyClassName(pianoKey: PianoKey, isPressed: boolean): string {
  const classNames = ['piano-key', 'painted'];
  classNames.push(pianoKey.isBlack ? 'piano-key--black painted--opaque' : 'piano-key--white');
  if (isPressed) classNames.push('piano-key--pressed');
  return classNames.join(' ');
}

function getKeyStyle(pianoKey: PianoKey): CSSProperties {
  if (!pianoKey.isBlack) {
    return { '--key-color': pianoKey.color } as CSSProperties;
  }
  // Black keys sit on the border between two white keys.
  const whiteKeysToTheLeft = PIANO_KEYS.filter((key) => !key.isBlack && key.semitone < pianoKey.semitone).length;
  return { '--white-keys-to-the-left': whiteKeysToTheLeft } as CSSProperties;
}
