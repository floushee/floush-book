/*
 * A hand-drawn outline for a rounded rectangle, as an SVG path.
 *
 * The wobble is calculated here instead of using the paint-ink filter: on big
 * shapes, browsers compute filters in tiles, and the line gets small jumps
 * where two tiles meet. A calculated line has no tiles, so it never tears.
 */

interface Point {
  x: number;
  y: number;
}

/** How far apart the points of the line are, in pixels. Smaller is smoother. */
const POINT_SPACING = 5;
/** How far the line strays from the exact shape, at most, in pixels. */
const WOBBLE = 1.6;
/** Like a real pen, the line runs a little past its start when it closes. */
const OVERLAP = 18;

/**
 * The outline of a `width` × `height` box with rounded corners, drawn by a
 * slightly shaky hand. The same `seed` always gives the same line, so it
 * doesn't change on every render; different seeds give different lines.
 */
export function createWobblyRoundedRectPath(width: number, height: number, radius: number, seed: number): string {
  const corners = getRoundedRectPoints(width, height, Math.min(radius, width / 2, height / 2));
  const shakyHand = createSmoothNoise(seed);

  let travelled = 0;
  const points: Point[] = [];
  for (let index = 0; index < corners.length + OVERLAP / POINT_SPACING; index++) {
    const { point, normal } = corners[index % corners.length];
    const offset = shakyHand(travelled) * WOBBLE;
    points.push({ x: point.x + normal.x * offset, y: point.y + normal.y * offset });
    travelled += POINT_SPACING;
  }

  return points.map(({ x, y }, index) => `${index === 0 ? 'M' : 'L'}${x.toFixed(1)} ${y.toFixed(1)}`).join(' ');
}

/**
 * Points along the exact rounded rectangle, about POINT_SPACING apart,
 * clockwise from the top left. Each comes with its normal (the direction
 * pointing outward), which is where the wobble pushes it.
 */
function getRoundedRectPoints(width: number, height: number, radius: number) {
  const points: { point: Point; normal: Point }[] = [];

  const straight = (from: Point, to: Point, normal: Point) => {
    const length = Math.hypot(to.x - from.x, to.y - from.y);
    const steps = Math.max(1, Math.round(length / POINT_SPACING));
    for (let step = 0; step < steps; step++) {
      const share = step / steps;
      points.push({ point: { x: from.x + (to.x - from.x) * share, y: from.y + (to.y - from.y) * share }, normal });
    }
  };

  const corner = (center: Point, startAngle: number) => {
    const steps = Math.max(2, Math.round((Math.PI / 2) * radius / POINT_SPACING));
    for (let step = 0; step < steps; step++) {
      const angle = startAngle + (step / steps) * (Math.PI / 2);
      const normal = { x: Math.cos(angle), y: Math.sin(angle) };
      points.push({ point: { x: center.x + normal.x * radius, y: center.y + normal.y * radius }, normal });
    }
  };

  // Angles in SVG coordinates (y points down): -90° is up, 0° is right.
  straight({ x: radius, y: 0 }, { x: width - radius, y: 0 }, { x: 0, y: -1 });
  corner({ x: width - radius, y: radius }, -Math.PI / 2);
  straight({ x: width, y: radius }, { x: width, y: height - radius }, { x: 1, y: 0 });
  corner({ x: width - radius, y: height - radius }, 0);
  straight({ x: width - radius, y: height }, { x: radius, y: height }, { x: 0, y: 1 });
  corner({ x: radius, y: height - radius }, Math.PI / 2);
  straight({ x: 0, y: height - radius }, { x: 0, y: radius }, { x: -1, y: 0 });
  corner({ x: radius, y: radius }, Math.PI);

  return points;
}

/**
 * A smooth up-and-down between -1 and 1 along the line: three slow waves of
 * different lengths added together, shifted by the seed. Smooth, so the line
 * bends gently instead of jittering.
 */
function createSmoothNoise(seed: number): (distance: number) => number {
  const waves = [
    { length: 170, weight: 0.55 },
    { length: 73, weight: 0.3 },
    { length: 31, weight: 0.15 },
  ].map((wave, index) => ({ ...wave, shift: pseudoRandom(seed * 3 + index) * Math.PI * 2 }));

  return (distance) =>
    waves.reduce((sum, { length, weight, shift }) => sum + weight * Math.sin((distance / length) * Math.PI * 2 + shift), 0);
}

/** A number from 0 to 1 that looks random but is always the same for the same input. */
function pseudoRandom(input: number): number {
  const value = Math.sin(input * 12.9898 + 78.233) * 43758.5453;
  return value - Math.floor(value);
}
