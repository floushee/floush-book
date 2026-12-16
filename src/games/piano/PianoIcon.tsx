import { PaintedIcon, type IconProps } from '../../core/paint/PaintedIcon';
import { palette } from '../../core/paint/palette';

/** A small keyboard with two music notes above it. */
export function PianoIcon(props: IconProps) {
  return (
    <PaintedIcon
      {...props}
      paint={
        <>
          <rect x="8" y="30" width="80" height="52" rx="8" fill="#FFF6E2" />
          <rect x="22" y="30" width="12" height="28" rx="3" fill={palette.ink} />
          <rect x="42" y="30" width="12" height="28" rx="3" fill={palette.ink} />
          <rect x="62" y="30" width="12" height="28" rx="3" fill={palette.ink} />
          <circle cx="62" cy="22" r="5.5" fill={palette.blue} />
          <circle cx="76" cy="18" r="5.5" fill={palette.blue} />
        </>
      }
      ink={
        <>
          <rect x="8" y="30" width="80" height="52" rx="8" />
          <path d="M28 56v26M48 56v26M68 56v26" />
          <rect x="22" y="30" width="12" height="28" rx="3" />
          <rect x="42" y="30" width="12" height="28" rx="3" />
          <rect x="62" y="30" width="12" height="28" rx="3" />
          <path d="M66 22 V8 L80 4 V16" />
          <circle cx="62" cy="22" r="5" />
          <circle cx="76" cy="18" r="5" />
        </>
      }
    />
  );
}
