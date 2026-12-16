import { useEffect, useState } from 'react';
import { playMistakeSound, playStepSound } from '../../core/audio/gameSounds';
import { useWindowEvent } from '../../core/hooks/useWindowEvent';
import { keyboardLayouts } from '../../core/i18n/keyboardLayouts';
import { useTranslation } from '../../core/i18n/locale';
import { PaintBlob } from '../../core/paint/PaintBlob';
import { palette } from '../../core/paint/palette';
import { pickRandom } from '../../core/random';
import { Celebration } from '../../core/rewards/Celebration';
import { StarProgress } from '../../core/rewards/StarProgress';
import { useStarRound } from '../../core/rewards/useStarRound';
import { OnScreenKeyboard } from './OnScreenKeyboard';
import { pictureWords } from './pictureWords';
import './TypingGame.css';

const SHOW_FINISHED_WORD_MILLISECONDS = 1500;

/** The child sees a picture and its word, and types the word letter by letter. */
export default function TypingGame() {
  const words = useTranslation(pictureWords);
  const keyboardLayout = useTranslation(keyboardLayouts);

  const [currentWord, setCurrentWord] = useState(() => pickRandom(words));
  const [typedLetterCount, setTypedLetterCount] = useState(0);
  const [mistakeCount, setMistakeCount] = useState(0);
  const { stars, starsPerRound, addStar, isCelebrating } = useStarRound();

  const letters = [...currentWord.word];
  const isWordFinished = typedLetterCount === letters.length;
  const nextLetter: string | undefined = letters[typedLetterCount];

  function typeLetter(letter: string) {
    if (isWordFinished || isCelebrating) return;

    if (letter !== nextLetter) {
      setMistakeCount((count) => count + 1);
      playMistakeSound();
      return;
    }

    const newTypedLetterCount = typedLetterCount + 1;
    setTypedLetterCount(newTypedLetterCount);

    // Every right letter plays the next note of a rising scale; the last one earns the star chime.
    if (newTypedLetterCount === letters.length) {
      addStar();
    } else {
      playStepSound(typedLetterCount);
    }
  }

  useWindowEvent('keydown', (event) => {
    if (event.repeat || event.ctrlKey || event.altKey || event.metaKey) return;

    const letter = event.key.toUpperCase();
    if (/^[A-Z]$/.test(letter)) typeLetter(letter);
  });

  // When the word is finished, show it for a moment and then continue with a new word.
  useEffect(() => {
    if (!isWordFinished) return;

    const timer = setTimeout(() => {
      setCurrentWord((previousWord) => pickRandom(words, previousWord));
      setTypedLetterCount(0);
      setMistakeCount(0);
    }, SHOW_FINISHED_WORD_MILLISECONDS);
    return () => clearTimeout(timer);
  }, [isWordFinished, words]);

  return (
    <div className="typing-game">
      <StarProgress stars={stars} starsPerRound={starsPerRound} />

      <div
        key={currentWord.word}
        className={isWordFinished ? 'typing-picture typing-picture--finished' : 'typing-picture'}
        aria-hidden="true"
      >
        <PaintBlob color={palette.blueLight} edgeColor={palette.blue} variant={currentWord.word.length} />
        <span className="typing-picture__emoji">{currentWord.picture}</span>
      </div>

      {/* Changing the key re-creates the row, which replays the shake animation after each mistake. */}
      <div key={mistakeCount} className={mistakeCount > 0 ? 'letter-tiles shake' : 'letter-tiles'}>
        {letters.map((letter, index) => (
          <span key={index} className={`letter-tile letter-tile--${getTileState(index, typedLetterCount)} painted`}>
            {letter}
          </span>
        ))}
      </div>

      <OnScreenKeyboard layout={keyboardLayout} highlightedLabel={nextLetter} onKeyPress={typeLetter} />

      {isCelebrating && <Celebration />}
    </div>
  );
}

function getTileState(tileIndex: number, typedLetterCount: number): 'typed' | 'next' | 'upcoming' {
  if (tileIndex < typedLetterCount) return 'typed';
  if (tileIndex === typedLetterCount) return 'next';
  return 'upcoming';
}
