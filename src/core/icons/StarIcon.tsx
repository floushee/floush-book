import { PaintedIcon, type IconProps } from '../paint/PaintedIcon';
import { palette } from '../paint/palette';

const STAR_SHAPE = 'M32 6 L39.6 22.5 L57.6 24.6 L44.2 37 L47.9 54.8 L32 45.9 L16.1 54.8 L19.8 37 L6.4 24.6 L24.4 22.5 Z';

/** A painted star. An empty star is a faint placeholder for one not earned yet. */
export function StarIcon({ isFilled = true, ...props }: IconProps & { isFilled?: boolean }) {
  return (
    <PaintedIcon
      {...props}
      viewBox="0 0 64 64"
      paint={<path d={STAR_SHAPE} fill={isFilled ? palette.sun : '#EFE4CF'} />}
      ink={<path d={STAR_SHAPE} stroke={isFilled ? palette.ink : '#C9BBA2'} />}
    />
  );
}
