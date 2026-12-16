import type { ReactNode } from 'react';
import { palette } from './palette';

/** Props every icon component accepts. */
export interface IconProps {
  /** Width and height in pixels. */
  size?: number;
  /** Description for screen readers. Leave it out when the icon is only decoration. */
  label?: string;
}

interface PaintedIconProps extends IconProps {
  /** Shapes filled with watercolor. They are drawn first, slightly offset. */
  paint: ReactNode;
  /** Ink outlines drawn on top. They use the ink color unless they set their own stroke. */
  ink: ReactNode;
  viewBox?: string;
}

/**
 * Draws an icon in the painted picture-book style:
 * watercolor shapes with wobbly ink outlines on top.
 */
export function PaintedIcon({ paint, ink, size = 96, label, viewBox = '0 0 96 96' }: PaintedIconProps) {
  return (
    <svg
      viewBox={viewBox}
      width={size}
      height={size}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      style={{ position: 'relative', flexShrink: 0 }}
    >
      <g filter="url(#paint-wash)" transform="translate(1.5 2)">
        {paint}
      </g>
      <g
        filter="url(#paint-ink)"
        fill="none"
        stroke={palette.ink}
        strokeWidth={3.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {ink}
      </g>
    </svg>
  );
}
