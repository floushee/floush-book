import { PaintedIcon, type IconProps } from '../../core/paint/PaintedIcon';
import { palette } from '../../core/paint/palette';

const HEAD = 'M36 26 C52 26 62 38 62 52 C62 66 52 76 36 76 C20 76 10 66 10 52 C10 38 20 26 36 26 Z';
const CARROT = 'M58 62 L80 36 C84 33 90 38 87 43 Z';

/** A round animal head with its mouth open, and a carrot flying toward it. */
export function FeedingIcon(props: IconProps) {
  return (
    <PaintedIcon
      {...props}
      paint={
        <>
          <circle cx="20" cy="30" r="8" fill={palette.terracotta} />
          <circle cx="52" cy="30" r="8" fill={palette.terracotta} />
          <path d={HEAD} fill={palette.terracotta} />
          <path d={CARROT} fill={palette.mustard} />
        </>
      }
      ink={
        <>
          <circle cx="20" cy="30" r="8" />
          <circle cx="52" cy="30" r="8" />
          <path d={HEAD} />
          <circle cx="28" cy="47" r="2.5" fill={palette.ink} />
          <circle cx="44" cy="47" r="2.5" fill={palette.ink} />
          <ellipse cx="38" cy="62" rx="6" ry="5" fill={palette.ink} />
          <path d={CARROT} strokeWidth={3} />
          <path d="M84 38 L88 24 M85 40 L95 32" stroke={palette.sageDark} />
        </>
      }
    />
  );
}
