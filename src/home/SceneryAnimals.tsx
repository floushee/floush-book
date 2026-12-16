import type { CSSProperties, ReactNode } from 'react';
import { ellipsePath, PaintedPart } from '../core/paint/PaintedPart';
import { palette } from '../core/paint/palette';
import './SceneryAnimals.css';

/*
 * Little animals that bring the home screen to life: birds flying across the
 * sky and rabbits hopping in the grass. They are decoration only: behind the
 * game cards, not clickable, and hidden from screen readers.
 * All movement is CSS animation, see SceneryAnimals.css.
 */

interface FlightPlan {
  color: string;
  size: number;
  /** Height in the sky, from the top of the screen. */
  top: string;
  /** Time to cross the whole screen. Different speeds keep the birds from flying in a row. */
  seconds: number;
  /** Starts the flight this many seconds "ago", so the birds are already in the sky when the page opens. */
  headStartSeconds: number;
}

const BIRDS: FlightPlan[] = [
  { color: palette.blue, size: 54, top: '9%', seconds: 34, headStartSeconds: 8 },
  { color: palette.terracotta, size: 40, top: '19%', seconds: 46, headStartSeconds: 30 },
  { color: palette.plum, size: 34, top: '5%', seconds: 58, headStartSeconds: 42 },
];

interface HoppingArea {
  furColor: string;
  size: number;
  /** Where the rabbit starts, from the left of the screen. */
  left: string;
  /** Height above the bottom of the screen: in the front or the back grass. */
  bottom: string;
  /**
   * One hop and the rest after it. Everything else follows from it: a walk is
   * four hops to the right and four back, and the legs move in step with the hops.
   */
  hopSeconds: number;
  headStartSeconds: number;
}

const RABBITS: HoppingArea[] = [
  { furColor: palette.card, size: 84, left: '9%', bottom: '8px', hopSeconds: 2, headStartSeconds: 0 },
  { furColor: palette.inkFaded, size: 64, left: '68%', bottom: '54px', hopSeconds: 2.4, headStartSeconds: 7 },
];

export function FlyingBirds() {
  return (
    <>
      {BIRDS.map((bird, index) => (
        <div
          key={index}
          className="flying-bird"
          style={
            {
              top: bird.top,
              animationDuration: `${bird.seconds}s`,
              animationDelay: `-${bird.headStartSeconds}s`,
            } as CSSProperties
          }
        >
          {/* Inside the flight across the screen, the bird also floats gently up and down. */}
          <div className="flying-bird__float" style={{ animationDelay: `-${index * 1.3}s` }}>
            <Bird color={bird.color} size={bird.size} />
          </div>
        </div>
      ))}
    </>
  );
}

export function HoppingRabbits() {
  return (
    <>
      {RABBITS.map((rabbit, index) => (
        <div
          key={index}
          className="hopping-rabbit"
          style={
            {
              left: rabbit.left,
              bottom: rabbit.bottom,
              // All animations of this rabbit use these two values, so they stay in step.
              '--hop-seconds': `${rabbit.hopSeconds}s`,
              '--head-start': `-${rabbit.headStartSeconds}s`,
            } as CSSProperties
          }
        >
          {/* The outer element walks left and right; this one jumps up and down. */}
          <div className="hopping-rabbit__jump">
            <Rabbit furColor={rabbit.furColor} size={rabbit.size} />
          </div>
        </div>
      ))}
    </>
  );
}

/* --- The painted animals. Both look to the right. Parts are drawn from back to front. --- */

/** A plain SVG canvas for animals made of `PaintedPart`s. */
function AnimalCanvas({ size, viewBox, children }: { size: number; viewBox: string; children: ReactNode }) {
  return (
    <svg width={size} height={size} viewBox={viewBox} aria-hidden="true" style={{ overflow: 'visible' }}>
      {children}
    </svg>
  );
}

/** Body and head in one shape, so no outline crosses where they meet. */
const BIRD_BODY =
  'M16 28 C16 20 24 17 32 18 C34 14 38 13 42 13 C50 13 55 18 54 23 C54 26 52 28 49 29 C48 34 40 39 29 38 C21 37 16 33 16 28 Z';
const BIRD_TAIL = 'M18 27 L4 20 L8 32 Z';
const BIRD_BEAK = 'M50 19 L61 22 L50 26 Z';
/** The wing points up; CSS swings it down and up around the shoulder. */
const BIRD_WING = 'M26 27 C24 15 32 6 40 7 C39 16 36 24 26 27 Z';

/** A round little bird. The wing is cream, so it shows against the blue sky and against the body. */
function Bird({ color, size }: { color: string; size: number }) {
  return (
    <AnimalCanvas size={size} viewBox="0 0 64 48">
      <PaintedPart d={BIRD_TAIL} fill={color} />
      <PaintedPart d={BIRD_BEAK} fill={palette.mustard} inkWidth={2.5} />
      <PaintedPart d={BIRD_BODY} fill={color} />
      <PaintedPart className="flying-bird__wing" d={BIRD_WING} fill={palette.card} inkWidth={3} />
      <circle cx="47" cy="20" r="2" fill={palette.ink} />
    </AnimalCanvas>
  );
}

/**
 * A rabbit seen from the side. The parts that move have class names:
 * ears (sway all the time), hind leg (kicks back on every hop),
 * front leg (reaches forward on every hop) and nose (twitches).
 */
function Rabbit({ furColor, size }: { furColor: string; size: number }) {
  return (
    <AnimalCanvas size={size} viewBox="0 0 100 80">
      <g transform="rotate(12 75 26)">
        <PaintedPart className="rabbit__ear rabbit__ear--far" d={ellipsePath(75, 12, 5, 14)} fill={furColor} inkWidth={3} />
      </g>
      <PaintedPart d={ellipsePath(19, 47, 7)} fill={palette.card} inkWidth={3} />
      <PaintedPart d={ellipsePath(44, 52, 25, 17)} fill={furColor} />

      <g className="rabbit__hind-leg">
        <PaintedPart d={ellipsePath(37, 68, 13, 4.5)} fill={furColor} inkWidth={3} />
        <PaintedPart d={ellipsePath(32, 56, 13, 12)} fill={furColor} />
      </g>
      <PaintedPart className="rabbit__front-leg" d={ellipsePath(61, 66, 4.5, 8)} fill={furColor} inkWidth={3} />

      <PaintedPart d={ellipsePath(72, 38, 14, 13)} fill={furColor} />
      <g transform="rotate(-8 67 27)">
        <g className="rabbit__ear">
          <PaintedPart d={ellipsePath(67, 12, 5.5, 15)} fill={furColor} inkWidth={3} />
          <path d={ellipsePath(67, 13, 2.5, 10)} fill={palette.terracottaLight} filter="url(#paint-wash)" />
        </g>
      </g>

      {/* The face */}
      <circle cx="74" cy="44" r="3.5" fill={palette.terracottaLight} filter="url(#paint-wash)" />
      <circle cx="77" cy="35" r="2.4" fill={palette.ink} />
      <circle cx="77.8" cy="34.2" r="0.8" fill={palette.card} />
      <circle className="rabbit__nose" cx="85" cy="39" r="2.2" fill={palette.terracotta} />
      <g fill="none" strokeLinecap="round" filter="url(#paint-ink)">
        <path d="M84 42 Q82 44.5 79.5 43" stroke={palette.ink} strokeWidth={1.6} />
        <path d="M84 40 L96 37 M84 41.5 L96 43" stroke={palette.inkFaded} strokeWidth={1.4} />
      </g>
    </AnimalCanvas>
  );
}
