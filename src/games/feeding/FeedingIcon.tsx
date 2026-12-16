import { PaintedIcon, type IconProps } from '../../core/paint/PaintedIcon';
import { palette } from '../../core/paint/palette';

const BONE =
  'M30 15 C25 11 29 4 34 7 C36 3 43 4 42 10 L56 10 C55 4 62 3 64 7 C69 4 73 11 68 15 C73 19 69 26 64 23 C62 27 55 26 56 20 L42 20 C43 26 36 27 34 23 C29 26 25 19 30 15 Z';
const HEAD = 'M48 32 C64 32 72 44 72 58 C72 74 62 84 48 84 C34 84 24 74 24 58 C24 44 32 32 48 32 Z';
const LEFT_EAR = 'M30 38 C20 38 12 50 14 64 C16 72 24 70 27 62 Z';
const RIGHT_EAR = 'M66 38 C76 38 84 50 82 64 C80 72 72 70 69 62 Z';
const TONGUE = 'M44 74 C44 82 52 82 52 74';

/** A happy dog with its tongue out, and a bone above its head: dinner time! */
export function FeedingIcon(props: IconProps) {
  return (
    <PaintedIcon
      {...props}
      paint={
        <>
          <path d={BONE} fill={palette.card} />
          <path d={HEAD} fill={palette.sun} />
          <path d={LEFT_EAR} fill={palette.terracotta} />
          <path d={RIGHT_EAR} fill={palette.terracotta} />
          <ellipse cx="48" cy="68" rx="15" ry="12" fill={palette.mustardLight} />
          <path d={`${TONGUE} Z`} fill={palette.terracotta} />
        </>
      }
      ink={
        <>
          <path d={BONE} />
          <path d={HEAD} />
          <path d={LEFT_EAR} />
          <path d={RIGHT_EAR} />
          <circle cx="40" cy="54" r="3" fill={palette.ink} />
          <circle cx="56" cy="54" r="3" fill={palette.ink} />
          <ellipse cx="48" cy="64" rx="5" ry="3.5" fill={palette.ink} />
          <path d="M40 70 C44 74 52 74 56 70" strokeWidth={2.5} />
          <path d={TONGUE} strokeWidth={2.5} />
        </>
      }
    />
  );
}
