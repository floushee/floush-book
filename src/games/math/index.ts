import { lazy } from 'react';
import { palette } from '../../core/paint/palette';
import type { GameDefinition } from '../GameDefinition';
import { MathIcon } from './MathIcon';

export const mathGame: GameDefinition = {
  id: 'math',
  Icon: MathIcon,
  color: palette.mustard,
  lightColor: palette.mustardLight,
  title: { de: 'Rechnen' },
  Component: lazy(() => import('./MathGame')),
};
