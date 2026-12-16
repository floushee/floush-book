import { useEffect, useState, type CSSProperties } from 'react';
import { playCorrectSound, playTapSound } from '../../core/audio/gameSounds';
import { useTranslation } from '../../core/i18n/locale';
import { Celebration } from '../../core/rewards/Celebration';
import { StarProgress } from '../../core/rewards/StarProgress';
import { useStarRound } from '../../core/rewards/useStarRound';
import { createBoard, getBoardLayout, PAIRS_PER_BOARD, type MemoryCard } from './memoryBoard';
import { memoryTexts } from './memoryTexts';
import './MemoryGame.css';

/** How long two different cards stay visible before they turn back over. */
const SHOW_MISMATCH_MILLISECONDS = 1100;
/** How long the finished board stays visible before the next board is dealt. */
const SHOW_FINISHED_BOARD_MILLISECONDS = 1600;

/** The child turns over two cards at a time and finds the pairs with the same picture. */
export default function MemoryGame() {
  const texts = useTranslation(memoryTexts);
  const { stars, starsPerRound, addStar, isCelebrating } = useStarRound(PAIRS_PER_BOARD.length);

  const [cards, setCards] = useState(() => createBoard(PAIRS_PER_BOARD[0]));
  /** The cards turned over right now that are not part of a found pair yet: at most two. */
  const [openCardIds, setOpenCardIds] = useState<number[]>([]);
  /** Pictures whose pair was found. Their cards stay open. */
  const [foundPictures, setFoundPictures] = useState<string[]>([]);

  const isBoardFinished = foundPictures.length * 2 === cards.length;
  const isMismatchShowing = openCardIds.length === 2;
  const isAcceptingClicks = !isMismatchShowing && !isBoardFinished && !isCelebrating;

  function turnOver(card: MemoryCard) {
    if (!isAcceptingClicks) return;
    if (openCardIds.includes(card.id) || foundPictures.includes(card.picture)) return;

    const firstOpenCard = cards.find((other) => other.id === openCardIds[0]);

    if (firstOpenCard?.picture === card.picture) {
      setFoundPictures((pictures) => [...pictures, card.picture]);
      setOpenCardIds([]);
      // The last pair finishes the board, which earns the star chime instead.
      const isLastPair = (foundPictures.length + 1) * 2 === cards.length;
      if (!isLastPair) playCorrectSound();
    } else {
      // Two different cards are no mistake in memory, just something learned: no "uh-uh".
      setOpenCardIds((ids) => [...ids, card.id]);
      playTapSound();
    }
  }

  // Two different cards: let the child look at them for a moment, then turn them back.
  useEffect(() => {
    if (!isMismatchShowing) return;
    const timer = setTimeout(() => setOpenCardIds([]), SHOW_MISMATCH_MILLISECONDS);
    return () => clearTimeout(timer);
  }, [isMismatchShowing]);

  // All pairs found: a star, and after a moment the next (maybe bigger) board.
  useEffect(() => {
    if (!isBoardFinished) return;

    addStar();
    const timer = setTimeout(() => {
      // `stars` already counts this board, so it is the index of the next board.
      // After a full round it starts again with the smallest board.
      const nextPairCount = PAIRS_PER_BOARD[(stars + 1) % PAIRS_PER_BOARD.length];
      setCards(createBoard(nextPairCount));
      setFoundPictures([]);
    }, SHOW_FINISHED_BOARD_MILLISECONDS);
    return () => clearTimeout(timer);
    // Runs only when the board becomes finished, not when the star count changes.
  }, [isBoardFinished]);

  const { columns, rows } = getBoardLayout(cards.length);

  return (
    <div className="memory-game">
      <StarProgress stars={stars} starsPerRound={starsPerRound} />

      <div
        className={isBoardFinished ? 'memory-board memory-board--finished' : 'memory-board'}
        style={{ '--columns': columns, '--rows': rows } as CSSProperties}
      >
        {cards.map((card) => {
          const isFound = foundPictures.includes(card.picture);
          const isOpen = isFound || openCardIds.includes(card.id);
          const isMismatch = isMismatchShowing && openCardIds.includes(card.id);

          return (
            <button
              key={card.id}
              className={getCardClassName({ isOpen, isFound, isMismatch })}
              onClick={() => turnOver(card)}
              aria-label={isOpen ? card.picture : texts.closedCard}
            >
              <span className="memory-card__inner">
                <span className="memory-card__face memory-card__back painted" aria-hidden="true">
                  <span className="memory-card__back-pattern" />
                </span>
                <span className="memory-card__face memory-card__front painted" aria-hidden="true">
                  <span className="memory-card__picture">{card.picture}</span>
                </span>
              </span>
            </button>
          );
        })}
      </div>

      {isCelebrating && <Celebration />}
    </div>
  );
}

function getCardClassName({ isOpen, isFound, isMismatch }: { isOpen: boolean; isFound: boolean; isMismatch: boolean }) {
  const classNames = ['memory-card', isOpen ? 'memory-card--open' : 'memory-card--closed'];
  if (isFound) classNames.push('memory-card--found');
  if (isMismatch) classNames.push('memory-card--mismatch');
  return classNames.join(' ');
}
