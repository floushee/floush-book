import { PaintedIcon, type IconProps } from '../../core/paint/PaintedIcon';
import { palette } from '../../core/paint/palette';

/** A toy block with the letter A. */
export function TypingIcon(props: IconProps) {
  return (
    <PaintedIcon
      {...props}
      paint={
        <>
          <path d="M18 34 L32 20 H82 L68 34 Z" fill={palette.sageLight} />
          <path d="M68 34 L82 20 V70 L68 84 Z" fill={palette.sageDark} />
          <rect x="18" y="34" width="50" height="50" rx="4" fill={palette.sage} />
        </>
      }
      ink={
        <>
          <path d="M18 34 L32 20 H82 L68 34 Z" />
          <path d="M68 34 L82 20 V70 L68 84 Z" />
          <rect x="18" y="34" width="50" height="50" rx="4" />
          <path d="M33 74 L43 44 L53 74 M36.5 64 H49.5" stroke={palette.card} strokeWidth={5} />
        </>
      }
    />
  );
}
