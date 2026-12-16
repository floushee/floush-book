import type { Translations } from './locale';

/**
 * One key of a physical keyboard.
 * `code` is the layout-independent key position (KeyboardEvent.code),
 * `label` is what is printed on that key in the given language's layout.
 */
export interface KeyboardKey {
  code: string;
  label: string;
}

/** The letter rows of a keyboard, from top to bottom. */
export type KeyboardLayout = KeyboardKey[][];

function row(...keys: [code: string, label: string][]): KeyboardKey[] {
  return keys.map(([code, label]) => ({ code, label }));
}

// German keyboards swap Y and Z compared to English ones.
const germanQwertz: KeyboardLayout = [
  row(
    ['KeyQ', 'Q'], ['KeyW', 'W'], ['KeyE', 'E'], ['KeyR', 'R'], ['KeyT', 'T'], ['KeyY', 'Z'],
    ['KeyU', 'U'], ['KeyI', 'I'], ['KeyO', 'O'], ['KeyP', 'P'], ['BracketLeft', 'Ü'],
  ),
  row(
    ['KeyA', 'A'], ['KeyS', 'S'], ['KeyD', 'D'], ['KeyF', 'F'], ['KeyG', 'G'], ['KeyH', 'H'],
    ['KeyJ', 'J'], ['KeyK', 'K'], ['KeyL', 'L'], ['Semicolon', 'Ö'], ['Quote', 'Ä'],
  ),
  row(
    ['KeyZ', 'Y'], ['KeyX', 'X'], ['KeyC', 'C'], ['KeyV', 'V'], ['KeyB', 'B'], ['KeyN', 'N'],
    ['KeyM', 'M'],
  ),
];

/** The keyboard layout most people using each language have. */
export const keyboardLayouts: Translations<KeyboardLayout> = {
  de: germanQwertz,
};

/** Finds the printed label of a key position, e.g. 'KeyY' → 'Z' on a German keyboard. */
export function findKeyLabel(layout: KeyboardLayout, code: string): string | undefined {
  return layout.flat().find((key) => key.code === code)?.label;
}
