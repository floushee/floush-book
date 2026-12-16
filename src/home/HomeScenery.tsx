import { palette } from '../core/paint/palette';
import { FlyingBirds, HoppingRabbits } from './SceneryAnimals';

/** The painted landscape behind the home screen: sky, clouds, the sun, green hills, birds and rabbits. */
export function HomeScenery() {
  return (
    <div className="home-scenery" aria-hidden="true">
      {/* The sky: a watercolor band across the whole top, with a soft wavy lower edge. */}
      <svg className="home-scenery__sky-band" viewBox="0 0 1280 300" preserveAspectRatio="none">
        <path
          d="M-30 -30 H1310 V236 C1140 272 980 226 800 252 C600 280 420 232 240 258 C140 272 60 250 -30 262 Z"
          fill={palette.sky}
          opacity={0.55}
          filter="url(#paint-wash)"
        />
      </svg>

      <svg className="home-scenery__sky" viewBox="0 0 560 280">
        <g transform="translate(96 64)">
          <path d={CLOUD_SHAPE} fill={CLOUD_COLOR} filter="url(#paint-wash)" transform="translate(2 3)" />
          <path d={CLOUD_SHAPE} fill="none" stroke={palette.ink} strokeWidth={3} strokeLinejoin="round" filter="url(#paint-ink)" />
        </g>
      </svg>

      <svg className="home-scenery__sun" viewBox="0 0 240 240">
        {/* A light halo under the yellow glow, so the glow stays warm on the blue sky. */}
        <circle cx="120" cy="110" r="104" fill={palette.card} opacity={0.85} filter="url(#paint-wash)" />
        <circle cx="120" cy="110" r="110" fill={palette.sun} opacity={0.22} filter="url(#paint-wash)" />
        <circle cx="121" cy="112" r="21" fill={palette.sun} filter="url(#paint-wash)" />
        <g fill="none" stroke={palette.ink} strokeWidth={3} strokeLinecap="round" filter="url(#paint-ink)">
          <circle cx="120" cy="110" r="20" />
          <path d="M120 70v10M120 140v10M80 110h10M150 110h10M92 82l7 7M141 131l7 7M148 82l-7 7M99 131l-7 7" />
        </g>
      </svg>

      <svg className="home-scenery__hills" viewBox="0 0 1280 160" preserveAspectRatio="none">
        <path
          d="M-20 50 C200 10 380 44 560 30 C760 14 960 56 1280 22 V200 H-20 Z"
          fill={palette.sage}
          opacity={0.45}
          filter="url(#paint-wash)"
        />
        <path
          d="M-20 108 C260 76 520 118 800 92 C1000 74 1160 100 1300 86 V200 H-20 Z"
          fill={palette.sage}
          opacity={0.6}
          filter="url(#paint-wash)"
        />
      </svg>

      <Clouds />
      <FlyingBirds />
      <HoppingRabbits />
    </div>
  );
}

const CLOUD_SHAPE =
  'M40 66 C18 66 14 44 32 40 C30 22 56 16 66 30 C74 12 106 14 108 36 C126 32 136 52 124 62 C122 64 120 66 116 66 Z';

const CLOUD_COLOR = '#FFFDF8';

interface CloudPlace {
  left: string;
  top: string;
  /** Width in pixels: smaller clouds look farther away. */
  width: number;
}

/** More clouds around the sun and the title, in addition to the one in the blue sky. */
const CLOUDS: CloudPlace[] = [
  { left: '38%', top: '3%', width: 150 },
  { left: '66%', top: '13%', width: 110 },
  { left: '2%', top: '27%', width: 90 },
  { left: '84%', top: '30%', width: 80 },
];

/** The clouds stay still; only the birds and rabbits move. */
function Clouds() {
  return (
    <>
      {CLOUDS.map((cloud, index) => (
        <svg
          key={index}
          className="home-scenery__cloud"
          viewBox="10 8 132 64"
          style={{ left: cloud.left, top: cloud.top, width: cloud.width }}
        >
          <path d={CLOUD_SHAPE} fill={CLOUD_COLOR} filter="url(#paint-wash)" transform="translate(2 3)" />
          <path d={CLOUD_SHAPE} fill="none" stroke={palette.ink} strokeWidth={3} strokeLinejoin="round" filter="url(#paint-ink)" />
        </svg>
      ))}
    </>
  );
}
