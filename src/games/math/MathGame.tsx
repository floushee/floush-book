import { useEffect, useState } from 'react';
import { playMistakeSound, playTapSound } from '../../core/audio/gameSounds';
import { useWindowEvent } from '../../core/hooks/useWindowEvent';
import { useTranslation } from '../../core/i18n/locale';
import { Celebration } from '../../core/rewards/Celebration';
import { StarProgress } from '../../core/rewards/StarProgress';
import { useStarRound } from '../../core/rewards/useStarRound';
import { DotGroup } from './DotGroup';
import { checkAnswer, createMathTask } from './mathTask';
import { mathTexts } from './mathTexts';
import './MathGame.css';

/** What the child sees after answering: nothing yet, a right answer, or a mistake. */
type Feedback = 'none' | 'correct' | 'mistake';

const SHOW_CORRECT_MILLISECONDS = 1200;
const SHOW_MISTAKE_MILLISECONDS = 800;

/** The child solves `a + b` / `a - b` and types the answer on the keyboard. */
export default function MathGame() {
  const texts = useTranslation(mathTexts);
  const [task, setTask] = useState(() => createMathTask());
  const [typedAnswer, setTypedAnswer] = useState('');
  const [feedback, setFeedback] = useState<Feedback>('none');
  const { stars, starsPerRound, addStar, isCelebrating } = useStarRound();

  const isAcceptingInput = feedback === 'none' && !isCelebrating;

  useWindowEvent('keydown', (event) => {
    if (!isAcceptingInput) return;

    if (event.key === 'Backspace') {
      setTypedAnswer((answer) => answer.slice(0, -1));
      return;
    }
    if (!/^[0-9]$/.test(event.key)) return;

    const answer = typedAnswer + event.key;
    setTypedAnswer(answer);

    const result = checkAnswer(answer, task.answer);
    // A right answer is rewarded with the star chime (played by useStarRound).
    if (result === 'correct') {
      addStar();
      setFeedback('correct');
    } else if (result === 'wrong') {
      setFeedback('mistake');
      playMistakeSound();
    } else {
      playTapSound();
    }
  });

  // After the feedback was visible for a moment: next task, or try the same task again.
  useEffect(() => {
    if (feedback === 'none') return;

    const wasCorrect = feedback === 'correct';
    const timer = setTimeout(
      () => {
        if (wasCorrect) setTask((currentTask) => createMathTask(currentTask));
        setTypedAnswer('');
        setFeedback('none');
      },
      wasCorrect ? SHOW_CORRECT_MILLISECONDS : SHOW_MISTAKE_MILLISECONDS,
    );
    return () => clearTimeout(timer);
  }, [feedback]);

  const isSubtraction = task.operator === '-';

  return (
    <div className="math-game">
      <StarProgress stars={stars} starsPerRound={starsPerRound} />

      <div className="math-task">
        <div className="math-task__number">
          <span>{task.left}</span>
          <DotGroup count={task.left} crossedOutCount={isSubtraction ? task.right : 0} />
        </div>

        <span className="math-task__symbol">{task.operator}</span>

        <div className="math-task__number">
          <span>{task.right}</span>
          <DotGroup count={task.right} crossedOutCount={isSubtraction ? task.right : 0} />
        </div>

        <span className="math-task__symbol">=</span>

        <div className={`math-task__answer math-task__answer--${feedback} painted`} aria-label={texts.answerLabel}>
          {typedAnswer || <span className="math-task__cursor">?</span>}
        </div>
      </div>

      {isCelebrating && <Celebration />}
    </div>
  );
}
