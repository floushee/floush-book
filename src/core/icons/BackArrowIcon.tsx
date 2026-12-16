import { PaintedIcon, type IconProps } from '../paint/PaintedIcon';
import { palette } from '../paint/palette';

const ARROW_SHAPE = 'M6 32 L30 10 V23 H58 V41 H30 V54 Z';

/** A big, chunky arrow pointing left: "go back". */
export function BackArrowIcon(props: IconProps) {
  return (
    <PaintedIcon
      {...props}
      viewBox="0 0 64 64"
      paint={<path d={ARROW_SHAPE} fill={palette.card} />}
      ink={<path d={ARROW_SHAPE} strokeWidth={4} />}
    />
  );
}
