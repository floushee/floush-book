import { PaintedIcon, type IconProps } from '../../core/paint/PaintedIcon';
import { palette } from '../../core/paint/palette';

/** Two dice-like blocks with a plus between them. */
export function MathIcon(props: IconProps) {
  return (
    <PaintedIcon
      {...props}
      paint={
        <>
          <rect x="6" y="30" width="34" height="34" rx="9" fill={palette.mustard} />
          <rect x="56" y="30" width="34" height="34" rx="9" fill="#FFF6E2" />
        </>
      }
      ink={
        <>
          <rect x="6" y="30" width="34" height="34" rx="9" />
          <rect x="56" y="30" width="34" height="34" rx="9" />
          <path d="M48 41v12M42 47h12" />
          <circle cx="23" cy="47" r="4" fill={palette.ink} />
          <circle cx="65" cy="39" r="4" fill={palette.ink} />
          <circle cx="81" cy="55" r="4" fill={palette.ink} />
        </>
      }
    />
  );
}
