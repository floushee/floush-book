import { lazy } from 'react';
import { palette } from '../../core/paint/palette';
import type { GameDefinition } from '../GameDefinition';
import { TypingIcon } from './TypingIcon';

export const typingGame: GameDefinition = {
  id: 'typing',
  Icon: TypingIcon,
  color: palette.sage,
  lightColor: palette.sageLight,
  title: { de: 'Buchstaben' },
  Component: lazy(() => import('./TypingGame')),
};
