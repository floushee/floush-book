import { PaintedIcon, type IconProps } from '../../core/paint/PaintedIcon';
import { palette } from '../../core/paint/palette';

/** A paint brush with a few paint drops: the icon of the drawing game. */
export function DrawingIcon(props: IconProps) {
  return (
    <PaintedIcon
      {...props}
      paint={
        <>
          <path d="M70 10 L86 26 L56 56 L40 40 Z" fill={palette.sun} />
          <path d="M40 40 L56 56 C52 72 36 82 12 84 C16 72 16 50 40 40 Z" fill={palette.terracotta} />
          <circle cx="76" cy="74" r="7" fill={palette.blue} />
          <circle cx="58" cy="84" r="5" fill={palette.sage} />
        </>
      }
      ink={
        <>
          <path d="M70 10 L86 26 L56 56 L40 40 Z" />
          <path d="M40 40 L56 56 C52 72 36 82 12 84 C16 72 16 50 40 40 Z" />
          <path d="M62 18 L78 34" />
        </>
      }
    />
  );
}

/** A sponge-like eraser. */
export function EraserIcon(props: IconProps) {
  return (
    <PaintedIcon
      {...props}
      paint={
        <>
          <path d="M14 60 L50 24 L80 54 L56 78 H32 Z" fill={palette.terracottaLight} />
          <path d="M14 60 L32 42 L62 72 L56 78 H32 Z" fill={palette.blue} />
        </>
      }
      ink={
        <>
          <path d="M14 60 L50 24 L80 54 L56 78 H32 Z" />
          <path d="M32 42 L62 72" />
          <path d="M60 86 H86" />
        </>
      }
    />
  );
}

/** A trash can: throws the whole drawing away. */
export function TrashIcon(props: IconProps) {
  return (
    <PaintedIcon
      {...props}
      paint={<path d="M24 30 H72 L66 84 H30 Z" fill={palette.blueLight} />}
      ink={
        <>
          <path d="M24 30 H72 L66 84 H30 Z" />
          <path d="M16 24 H80 M38 24 V16 H58 V24" />
          <path d="M40 42 V72 M48 42 V72 M56 42 V72" />
        </>
      }
    />
  );
}
