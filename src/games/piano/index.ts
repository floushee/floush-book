import { lazy } from 'react';
import { palette } from '../../core/paint/palette';
import type { GameDefinition } from '../GameDefinition';
import { PianoIcon } from './PianoIcon';

export const pianoGame: GameDefinition = {
  id: 'piano',
  Icon: PianoIcon,
  color: palette.blue,
  lightColor: palette.blueLight,
  title: { de: 'Klavier' },
  silencesBackgroundMusic: true,
  Component: lazy(() => import('./PianoGame')),
};
