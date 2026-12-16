import { palette } from '../core/paint/palette';

/** The painted landscape behind the home screen: sky, a cloud, the sun and green hills. */
export function HomeScenery() {
  return (
    <div className="home-scenery" aria-hidden="true">
      <svg className="home-scenery__sky" viewBox="0 0 560 280">
        <ellipse cx="230" cy="120" rx="280" ry="120" fill={palette.sky} opacity={0.55} filter="url(#paint-wash)" />
        <g transform="translate(96 64)">
          <path d={CLOUD_SHAPE} fill="#FFFDF8" filter="url(#paint-wash)" transform="translate(2 3)" />
          <path d={CLOUD_SHAPE} fill="none" stroke={palette.ink} strokeWidth={3} strokeLinejoin="round" filter="url(#paint-ink)" />
        </g>
      </svg>

      <svg className="home-scenery__sun" viewBox="0 0 240 240">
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
    </div>
  );
}

const CLOUD_SHAPE =
  'M40 66 C18 66 14 44 32 40 C30 22 56 16 66 30 C74 12 106 14 108 36 C126 32 136 52 124 62 C122 64 120 66 116 66 Z';
