import { lazy } from 'react';
import { palette } from '../../core/paint/palette';
import type { GameDefinition } from '../GameDefinition';
import { FeedingIcon } from './FeedingIcon';

export const feedingGame: GameDefinition = {
  id: 'feeding',
  Icon: FeedingIcon,
  color: palette.sun,
  lightColor: palette.mustardLight,
  title: { de: 'Tiere füttern' },
  Component: lazy(() => import('./FeedingGame')),
};
