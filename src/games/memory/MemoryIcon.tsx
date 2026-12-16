import { PaintedIcon, type IconProps } from '../../core/paint/PaintedIcon';
import { palette } from '../../core/paint/palette';

const BACK_CARD = 'M10 22 L46 14 L54 66 L18 74 Z';
const FRONT_CARD = 'M44 20 H82 V74 H44 Z';
const HEART = 'M63 60 C52 52 50 46 53 42 C56 38 61 39 63 43 C65 39 70 38 73 42 C76 46 74 52 63 60 Z';

/** Two cards: one lying face down, one turned over and showing a heart. */
export function MemoryIcon(props: IconProps) {
  return (
    <PaintedIcon
      {...props}
      paint={
        <>
          <path d={BACK_CARD} fill={palette.plum} />
          <circle cx="32" cy="44" r="8" fill={palette.plumLight} />
          <path d={FRONT_CARD} fill={palette.card} />
          <path d={HEART} fill={palette.terracotta} />
        </>
      }
      ink={
        <>
          <path d={BACK_CARD} />
          <path d={FRONT_CARD} />
          <path d={HEART} strokeWidth={2.5} />
        </>
      }
    />
  );
}
