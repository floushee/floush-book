import { palette } from './palette';

interface PaintedPartProps {
  /** The outline of the part, as an SVG path. `ellipsePath` makes one for round parts. */
  d: string;
  fill: string;
  /** For animating the part, e.g. a flapping wing. Paint and ink move together. */
  className?: string;
  inkWidth?: number;
}

/**
 * One part of a painted picture (a wing, an ear, a leg) with its watercolor and
 * its ink outline in a single group.
 *
 * Unlike `PaintedIcon`, which paints everything first and draws all outlines on
 * top, every part here is complete on its own. That allows two things:
 * - a part can move (paint and outline stay together), and
 * - a part in front covers the parts behind it, outlines included,
 *   so draw the parts from back to front.
 */
export function PaintedPart({ d, fill, className, inkWidth = 3.5 }: PaintedPartProps) {
  return (
    <g className={className}>
      {/* Plain paper underneath, so nothing behind the part shines through the watercolor. */}
      <path d={d} fill={palette.paper} filter="url(#paint-ink)" />
      <path d={d} fill={fill} filter="url(#paint-wash)" transform="translate(1 1.5)" />
      <path
        d={d}
        fill="none"
        stroke={palette.ink}
        strokeWidth={inkWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        filter="url(#paint-ink)"
      />
    </g>
  );
}

/** An ellipse as a path, for `PaintedPart`. A circle is an ellipse with `radiusX === radiusY`. */
export function ellipsePath(centerX: number, centerY: number, radiusX: number, radiusY = radiusX): string {
  const left = centerX - radiusX;
  const right = centerX + radiusX;
  // Two half arcs: from the left point to the right point and back.
  return `M${left} ${centerY} A${radiusX} ${radiusY} 0 1 0 ${right} ${centerY} A${radiusX} ${radiusY} 0 1 0 ${left} ${centerY} Z`;
}
