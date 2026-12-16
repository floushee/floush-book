/**
 * All colors of the painted picture-book look.
 *
 * This is the single source of truth: SVG icons use these values directly,
 * and CSS gets them as variables (`paper` → `var(--color-paper)`,
 * `sageLight` → `var(--color-sage-light)`), see `applyPaletteToDocument`.
 */
export const palette = {
  paper: '#F7EEDC',
  card: '#FFFBF2',
  ink: '#3B3330',
  inkFaded: '#9A8C77',

  mustard: '#E9A23B',
  mustardLight: '#F8DDA6',
  sun: '#F2C14E',
  sage: '#8DB580',
  sageLight: '#D5E6CC',
  sageDark: '#6F9B62',
  terracotta: '#E07A5F',
  terracottaLight: '#F6CDBF',
  blue: '#6C8EBF',
  blueLight: '#CAD8EC',
  plum: '#9C7BB5',
  plumLight: '#E3D6EE',
  sky: '#9DBDE3',
} as const;

export type PaletteColor = keyof typeof palette;

/** Makes every palette color available to CSS as `--color-<name>`. */
export function applyPaletteToDocument(): void {
  for (const [name, value] of Object.entries(palette)) {
    document.documentElement.style.setProperty(`--color-${toKebabCase(name)}`, value);
  }
}

function toKebabCase(camelCase: string): string {
  return camelCase.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);
}
