import { lazy } from 'react';
import { palette } from '../../core/paint/palette';
import type { GameDefinition } from '../GameDefinition';
import { DrawingIcon } from './drawingIcons';

export const drawingGame: GameDefinition = {
  id: 'drawing',
  Icon: DrawingIcon,
  color: palette.terracotta,
  lightColor: palette.terracottaLight,
  title: { de: 'Malen' },
  Component: lazy(() => import('./DrawingGame')),
};
