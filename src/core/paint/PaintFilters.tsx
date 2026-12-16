/**
 * The SVG filters behind the painted look. Rendered once for the whole app;
 * everything else refers to them by id, in SVG (`filter="url(#paint-wash)"`)
 * and in CSS (`filter: url(#paint-wash)`).
 *
 * - paint-ink:     makes lines wobble slightly, like drawn with a brush pen.
 * - paint-wash:    gives fills watercolor edges and uneven pigment.
 * - paint-picture: a gentle version of the wash for emoji pictures.
 * - paint-paper:   the grain of the paper (see PaperTexture).
 */
export function PaintFilters() {
  return (
    <svg width="0" height="0" aria-hidden="true" style={{ position: 'absolute' }}>
      <defs>
        <filter id="paint-ink" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves={2} seed={4} result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale={4.5} xChannelSelector="R" yChannelSelector="G" />
        </filter>

        <filter id="paint-wash" x="-15%" y="-15%" width="130%" height="130%">
          {/* 1. Wobbly edges */}
          <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves={3} seed={11} result="edgeNoise" />
          <feDisplacementMap in="SourceGraphic" in2="edgeNoise" scale={9} xChannelSelector="R" yChannelSelector="G" result="wobbly" />
          {/* 2. Uneven pigment: fine noise turned into a transparency pattern */}
          <feTurbulence type="fractalNoise" baseFrequency="0.35" numOctaves={2} seed={7} result="grainNoise" />
          <feColorMatrix
            in="grainNoise"
            type="matrix"
            values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -0.9 1.25"
            result="pigment"
          />
          <feComposite in="wobbly" in2="pigment" operator="in" />
        </filter>

        <filter id="paint-picture" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves={2} seed={3} result="edgeNoise" />
          <feDisplacementMap in="SourceGraphic" in2="edgeNoise" scale={5} xChannelSelector="R" yChannelSelector="G" result="wobbly" />
          <feTurbulence type="fractalNoise" baseFrequency="0.5" numOctaves={2} seed={9} result="grainNoise" />
          <feColorMatrix
            in="grainNoise"
            type="matrix"
            values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -0.6 1.25"
            result="pigment"
          />
          <feComposite in="wobbly" in2="pigment" operator="in" />
        </filter>

        <filter id="paint-paper" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={3} seed={5} />
          {/* Turn the noise into faint brown specks. */}
          <feColorMatrix type="matrix" values="0 0 0 0 0.42  0 0 0 0 0.34  0 0 0 0 0.26  0 0 0 0.55 0" />
        </filter>
      </defs>
    </svg>
  );
}

/** A fine paper grain laid over the whole app. Clicks go through it. */
export function PaperTexture() {
  return (
    <svg className="paper-texture" aria-hidden="true">
      <rect width="100%" height="100%" filter="url(#paint-paper)" />
    </svg>
  );
}
