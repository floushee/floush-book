import { useLayoutEffect, useRef, useState } from 'react';
import { palette } from './palette';
import { createWobblyRoundedRectPath } from './wobblyOutline';

interface InkFrameProps {
  /** Corner radius in pixels; use the same as the element's border-radius. */
  radius: number;
  /** Picks the wobble. Give neighboring frames different seeds, so they don't look copied. */
  seed?: number;
  /** Line width in pixels. */
  width?: number;
}

/**
 * A hand-drawn ink outline around its parent element, for big shapes like the
 * game cards. It is drawn as a calculated line instead of with the paint-ink
 * filter, which leaves small jumps in long lines (see wobblyOutline.ts).
 * The parent needs `position: relative` (`.painted` has it).
 */
export function InkFrame({ radius, seed = 1, width = 3.5 }: InkFrameProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const [size, setSize] = useState({ width: 0, height: 0 });

  // Measure before the first paint, and again whenever the element changes size.
  useLayoutEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;

    const measure = () => setSize({ width: svg.clientWidth, height: svg.clientHeight });
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(svg);
    return () => observer.disconnect();
  }, []);

  return (
    <svg
      ref={svgRef}
      aria-hidden="true"
      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', overflow: 'visible', pointerEvents: 'none' }}
    >
      {size.width > 0 && (
        <path
          d={createWobblyRoundedRectPath(size.width, size.height, radius, seed)}
          fill="none"
          stroke={palette.ink}
          strokeWidth={width}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
    </svg>
  );
}
