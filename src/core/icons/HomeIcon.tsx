import { PaintedIcon, type IconProps } from '../paint/PaintedIcon';
import { palette } from '../paint/palette';

export function HomeIcon(props: IconProps) {
  return (
    <PaintedIcon
      {...props}
      viewBox="0 0 64 64"
      paint={
        <>
          <path d="M10 30 L32 12 L54 30 V54 H10 Z" fill={palette.terracotta} />
          <path d="M26 54 V40 H38 V54" fill={palette.card} />
        </>
      }
      ink={
        <>
          <path d="M10 30 L32 12 L54 30 V54 H10 Z" />
          <path d="M26 54 V40 H38 V54" />
        </>
      }
    />
  );
}
