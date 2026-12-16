import { PaintedIcon, type IconProps } from '../paint/PaintedIcon';
import { palette } from '../paint/palette';

const LEFT_HEAD = 'M20 70 C20 62 30 58 37 61 C42 64 40 72 33 75 C26 78 20 76 20 70 Z';
const RIGHT_HEAD = 'M54 62 C54 54 64 50 71 53 C76 56 74 64 67 67 C60 70 54 68 54 62 Z';
const BEAM = 'M38 30 L74 20 L74 30 L38 40 Z';

/** Two beamed music notes. When the music is off, they are faded and crossed out. */
export function MusicIcon({ isOff = false, ...props }: IconProps & { isOff?: boolean }) {
  const noteColor = isOff ? palette.inkFaded : palette.plum;

  return (
    <PaintedIcon
      {...props}
      paint={
        <>
          <path d={LEFT_HEAD} fill={noteColor} />
          <path d={RIGHT_HEAD} fill={noteColor} />
        </>
      }
      ink={
        <>
          <path d={LEFT_HEAD} />
          <path d={RIGHT_HEAD} />
          <path d="M39 64 V32 M73 56 V22" />
          <path d={BEAM} fill={palette.ink} />
          {isOff && <path d="M14 14 L82 82" stroke={palette.terracotta} strokeWidth={7} />}
        </>
      }
    />
  );
}
