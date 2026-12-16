import type { ComponentType, LazyExoticComponent } from 'react';
import type { Translations } from '../core/i18n/locale';
import type { IconProps } from '../core/paint/PaintedIcon';

/**
 * Everything the app needs to know about a game to show it on the home screen
 * and to start it. Every game folder exports one of these from its `index.ts`.
 */
export interface GameDefinition {
  /** Unique, URL-friendly id. Used in the address: `#/games/<id>`. */
  id: string;
  /** Painted picture of the game. Children recognize games by it. */
  Icon: ComponentType<IconProps>;
  /** The game's main color, e.g. for its header. Take it from the palette. */
  color: string;
  /** A light version of the color, painted behind the icon. */
  lightColor: string;
  /** Name of the game, for parents and screen readers. */
  title: Translations<string>;
  /** True for games with their own music, like the piano: the background music pauses there. */
  silencesBackgroundMusic?: boolean;
  /** The game itself. It is loaded lazily, only when the game is opened. */
  Component: LazyExoticComponent<ComponentType>;
}
