import { randomInt } from '../../core/random';

export type Operator = '+' | '-';

export interface MathTask {
  left: number;
  operator: Operator;
  right: number;
  answer: number;
}

/** All numbers in a task (and its answer) stay within this limit. */
const LARGEST_NUMBER = 10;

/**
 * Creates a random task like `3 + 4` or `9 - 5`.
 * Both numbers are at least 1, and the answer is between 0 and 10.
 * The new task is never the same as `previousTask`.
 */
export function createMathTask(previousTask?: MathTask): MathTask {
  let task: MathTask;
  do {
    task = Math.random() < 0.5 ? createAddition() : createSubtraction();
  } while (previousTask && isSameTask(task, previousTask));
  return task;
}

function createAddition(): MathTask {
  const left = randomInt(1, LARGEST_NUMBER - 1);
  const right = randomInt(1, LARGEST_NUMBER - left);
  return { left, operator: '+', right, answer: left + right };
}

function createSubtraction(): MathTask {
  const left = randomInt(1, LARGEST_NUMBER);
  const right = randomInt(1, left);
  return { left, operator: '-', right, answer: left - right };
}

function isSameTask(a: MathTask, b: MathTask): boolean {
  return a.left === b.left && a.operator === b.operator && a.right === b.right;
}

export type AnswerCheck = 'correct' | 'wrong' | 'incomplete';

/**
 * Judges the digits typed so far as early as possible.
 * Typing "1" when the answer is 10 is `incomplete` (the child may still type the 0),
 * typing "2" when the answer is 10 is already `wrong`.
 */
export function checkAnswer(typedDigits: string, correctAnswer: number): AnswerCheck {
  const correctDigits = String(correctAnswer);
  if (typedDigits === correctDigits) return 'correct';
  if (correctDigits.startsWith(typedDigits)) return 'incomplete';
  return 'wrong';
}
