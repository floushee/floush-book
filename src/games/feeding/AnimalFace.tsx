import { useId, type ReactNode } from 'react';
import { PaintedIcon } from '../../core/paint/PaintedIcon';
import { palette } from '../../core/paint/palette';
import type { Animal } from './meals';

/** What the mouth does: smiling, wide open for food coming close, or chewing. */
export type MouthState = 'smiling' | 'open' | 'chewing';

/*
 * All animals share one round head with eyes, nose, cheeks and mouth.
 * They differ in their ears (and whiskers or a muzzle) and their colors.
 * Coordinates are in a 200 × 200 box; the head is centered at (100, 115).
 */
const HEAD = { cx: 100, cy: 115, r: 62 };

interface AnimalLook {
  headColor: string;
  /** Inner ears, or the whole ears of the dog. */
  earColor: string;
  /** Ear shapes as SVG elements; drawn with `fill`, so the same elements work as paint and as ink. */
  ears: (fill: string) => ReactNode;
  /** Floppy dog ears hang in front of the head, all other ears are behind it. */
  areEarsInFront?: boolean;
  /** A lighter patch around nose and mouth. */
  muzzleColor?: string;
  hasWhiskers?: boolean;
}

const LOOKS: Record<Animal, AnimalLook> = {
  rabbit: {
    headColor: palette.card,
    earColor: palette.terracottaLight,
    ears: (fill) => (
      <>
        <ellipse cx="74" cy="44" rx="17" ry="44" fill={fill} transform="rotate(-8 74 44)" />
        <ellipse cx="126" cy="44" rx="17" ry="44" fill={fill} transform="rotate(8 126 44)" />
      </>
    ),
  },
  mouse: {
    headColor: palette.inkFaded,
    earColor: palette.terracottaLight,
    ears: (fill) => (
      <>
        <circle cx="48" cy="62" r="32" fill={fill} />
        <circle cx="152" cy="62" r="32" fill={fill} />
      </>
    ),
    hasWhiskers: true,
  },
  cat: {
    headColor: palette.blue,
    earColor: palette.blueLight,
    ears: (fill) => (
      <>
        <path d="M46 96 L54 28 L98 60 Z" fill={fill} />
        <path d="M154 96 L146 28 L102 60 Z" fill={fill} />
      </>
    ),
    hasWhiskers: true,
  },
  dog: {
    headColor: palette.sun,
    earColor: palette.terracotta,
    ears: (fill) => (
      <>
        <ellipse cx="44" cy="104" rx="19" ry="42" fill={fill} transform="rotate(18 44 104)" />
        <ellipse cx="156" cy="104" rx="19" ry="42" fill={fill} transform="rotate(-18 156 104)" />
      </>
    ),
    areEarsInFront: true,
    muzzleColor: palette.mustardLight,
  },
  bear: {
    headColor: palette.terracotta,
    earColor: palette.terracottaLight,
    ears: (fill) => (
      <>
        <circle cx="56" cy="62" r="22" fill={fill} />
        <circle cx="144" cy="62" r="22" fill={fill} />
      </>
    ),
    muzzleColor: palette.mustardLight,
  },
};

const NO_FILL = 'none';

/** A big painted animal head. Its mouth opens when food comes close, and it chews. */
export function AnimalFace({ animal, mouth, size }: { animal: Animal; mouth: MouthState; size: number }) {
  const look = LOOKS[animal];

  const maskId = useId();

  // Head and ears overlap. Their paint is simply stacked, but the ink outline
  // of the part behind must be hidden where the part in front covers it.
  const head = (fill: string) => <circle {...HEAD} fill={fill} />;
  const backShape = look.areEarsInFront ? head : look.ears;
  const frontShape = look.areEarsInFront ? look.ears : head;
  const backColor = look.areEarsInFront ? look.headColor : look.earColor;
  const frontColor = look.areEarsInFront ? look.earColor : look.headColor;

  return (
    <PaintedIcon
      size={size}
      viewBox="0 0 200 200"
      paint={
        <>
          {backShape(backColor)}
          {frontShape(frontColor)}
          {look.muzzleColor && <ellipse cx="100" cy="138" rx="32" ry="25" fill={look.muzzleColor} />}
          <circle cx="62" cy="132" r="10" fill={palette.terracottaLight} />
          <circle cx="138" cy="132" r="10" fill={palette.terracottaLight} />
          {mouth === 'open' && <ellipse cx="100" cy="150" rx="13" ry="9" fill={palette.terracotta} />}
        </>
      }
      ink={
        <>
          {/* The mask is white (visible) everywhere except under the front shape. */}
          <mask id={maskId}>
            <rect width="200" height="200" fill="white" />
            {frontShape('black')}
          </mask>
          <g mask={`url(#${maskId})`}>{backShape(NO_FILL)}</g>
          {frontShape(NO_FILL)}
          {look.hasWhiskers && <Whiskers />}
          <Eyes areClosed={mouth === 'chewing'} />
          <ellipse cx="100" cy="124" rx="8" ry="6" fill={palette.ink} />
          <Mouth state={mouth} />
        </>
      }
    />
  );
}

/** Round dots, or happy closed arcs (like "^ ^") while the animal enjoys its food. */
function Eyes({ areClosed }: { areClosed: boolean }) {
  if (areClosed) {
    return (
      <>
        <path d="M68 106 Q78 94 88 106" />
        <path d="M112 106 Q122 94 132 106" />
      </>
    );
  }
  return (
    <>
      <circle cx="78" cy="102" r="7" fill={palette.ink} />
      <circle cx="122" cy="102" r="7" fill={palette.ink} />
    </>
  );
}

function Mouth({ state }: { state: MouthState }) {
  switch (state) {
    case 'open':
      return <ellipse cx="100" cy="146" rx="18" ry="16" fill={palette.ink} fillOpacity={0.85} />;
    case 'chewing':
      // A wavy line: the cheeks are full.
      return <path d="M84 140 Q92 134 100 140 Q108 146 116 140" />;
    case 'smiling':
      return <path d="M100 130 V136 M86 136 Q93 144 100 136 Q107 144 114 136" />;
  }
}

function Whiskers() {
  return (
    <g strokeWidth={2.5}>
      <path d="M68 126 L36 120 M68 132 L38 138" />
      <path d="M132 126 L164 120 M132 132 L162 138" />
    </g>
  );
}
