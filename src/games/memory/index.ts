import { lazy } from 'react';
import { palette } from '../../core/paint/palette';
import type { GameDefinition } from '../GameDefinition';
import { MemoryIcon } from './MemoryIcon';

export const memoryGame: GameDefinition = {
  id: 'memory',
  Icon: MemoryIcon,
  color: palette.plum,
  lightColor: palette.plumLight,
  title: { de: 'Memory' },
  Component: lazy(() => import('./MemoryGame')),
};
