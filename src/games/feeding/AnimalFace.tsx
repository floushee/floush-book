import { useId, type ReactNode } from 'react';
import { PaintedIcon } from '../../core/paint/PaintedIcon';
import { palette } from '../../core/paint/palette';
import type { Animal } from './meals';

/** What the mouth does: smiling, wide open for food coming close, or chewing. */
export type MouthState = 'smiling' | 'open' | 'chewing';

/*
 * All animals share one round head with eyes, nose, cheeks and mouth.
 * They differ in their ears and colors, and some have a little extra:
 * whiskers, a muzzle, a light face, eye patches, a beak or a snout.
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
  /** A light face around eyes, nose and mouth, like a monkey's. */
  faceColor?: string;
  /** Dark patches around the eyes, like a panda's. */
  eyePatchColor?: string;
  hasWhiskers?: boolean;
  /** Two big front teeth, like a squirrel's. */
  hasTeeth?: boolean;
  /** A small round nose (most animals), a bird's beak or a pig's snout. */
  nose?: 'button' | 'beak' | 'snout';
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
  monkey: {
    headColor: palette.inkFaded,
    earColor: palette.mustardLight,
    ears: (fill) => (
      <>
        <circle cx="40" cy="114" r="22" fill={fill} />
        <circle cx="160" cy="114" r="22" fill={fill} />
      </>
    ),
    faceColor: palette.mustardLight,
  },
  panda: {
    headColor: palette.card,
    earColor: palette.ink,
    ears: (fill) => (
      <>
        <circle cx="54" cy="64" r="22" fill={fill} />
        <circle cx="146" cy="64" r="22" fill={fill} />
      </>
    ),
    eyePatchColor: palette.ink,
  },
  chick: {
    headColor: palette.sun,
    earColor: palette.sun,
    // No ears: a little tuft of feathers on top.
    ears: (fill) => <path d="M90 58 C84 40 94 34 100 50 C104 34 116 40 110 58 Z" fill={fill} />,
    nose: 'beak',
  },
  squirrel: {
    headColor: palette.mustard,
    earColor: palette.mustard,
    // Pointed ears with a tuft at the tip.
    ears: (fill) => (
      <>
        <path d="M56 84 C46 62 50 38 60 24 C70 42 78 62 80 74 Z" fill={fill} />
        <path d="M144 84 C154 62 150 38 140 24 C130 42 122 62 120 74 Z" fill={fill} />
      </>
    ),
    muzzleColor: palette.mustardLight,
    hasTeeth: true,
  },
  pig: {
    headColor: palette.terracottaLight,
    earColor: palette.terracottaLight,
    ears: (fill) => (
      <>
        <path d="M48 86 L56 40 L92 64 Z" fill={fill} />
        <path d="M152 86 L144 40 L108 64 Z" fill={fill} />
      </>
    ),
    nose: 'snout',
  },
};

/** The monkey's light face: a wide heart shape around eyes, nose and mouth. */
const MONKEY_FACE =
  'M100 90 C112 76 142 78 146 102 C150 124 134 134 132 146 C128 170 72 170 68 146 C66 134 50 124 54 102 C58 78 88 76 100 90 Z';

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
  const nose = look.nose ?? 'button';
  // The snout sits where nose and mouth usually are, so the mouth moves down a little.
  const mouthOffset = nose === 'snout' ? 12 : 0;

  return (
    <PaintedIcon
      size={size}
      // A little room around the 200 × 200 box, so tall ears (the rabbit's) are not cut off.
      viewBox="-10 -18 220 220"
      paint={
        <>
          {backShape(backColor)}
          {frontShape(frontColor)}
          {look.faceColor && <path d={MONKEY_FACE} fill={look.faceColor} />}
          {look.muzzleColor && <ellipse cx="100" cy="138" rx="32" ry="25" fill={look.muzzleColor} />}
          {look.eyePatchColor && <EyePatches color={look.eyePatchColor} />}
          <circle cx="62" cy="132" r="10" fill={palette.terracottaLight} />
          <circle cx="138" cy="132" r="10" fill={palette.terracottaLight} />
          {nose === 'snout' && <ellipse cx="100" cy="126" rx="21" ry="14" fill={palette.terracotta} />}
          {nose === 'beak' && <Beak isOpen={mouth === 'open'} fill={palette.terracotta} />}
          {nose !== 'beak' && mouth === 'open' && (
            <ellipse cx="100" cy={150 + mouthOffset} rx="13" ry="9" fill={palette.terracotta} />
          )}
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
          {nose === 'button' && <ellipse cx="100" cy="124" rx="8" ry="6" fill={palette.ink} />}
          {nose === 'snout' && <Snout />}
          {nose === 'beak' ? (
            <Beak isOpen={mouth === 'open'} fill={NO_FILL} />
          ) : (
            <g transform={`translate(0 ${mouthOffset})`}>
              <Mouth state={mouth} />
            </g>
          )}
          {look.hasTeeth && <FrontTeeth />}
        </>
      }
    />
  );
}

/** Round eyes with a little shine, or happy closed arcs (like "^ ^") while the animal enjoys its food. */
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
      {/* The shine also keeps the eyes visible in a panda's dark eye patches. */}
      <circle cx="80.5" cy="99.5" r="2.4" fill={palette.card} stroke="none" />
      <circle cx="124.5" cy="99.5" r="2.4" fill={palette.card} stroke="none" />
    </>
  );
}

/** A panda's dark patches, drooping a little to the outside. */
function EyePatches({ color }: { color: string }) {
  return (
    <>
      <ellipse cx="76" cy="105" rx="15" ry="20" fill={color} transform="rotate(30 76 105)" />
      <ellipse cx="124" cy="105" rx="15" ry="20" fill={color} transform="rotate(-30 124 105)" />
    </>
  );
}

/** Two big front teeth below the nose, white with a line between them. */
function FrontTeeth() {
  return (
    <g strokeWidth={2.5}>
      <path d="M92 138 H108 V148 Q108 151 105 151 H95 Q92 151 92 148 Z" fill={palette.card} />
      <path d="M100 138 V151" />
    </g>
  );
}

/** A pig's snout with two nostrils. */
function Snout() {
  return (
    <>
      <ellipse cx="100" cy="126" rx="21" ry="14" />
      <ellipse cx="92" cy="126" rx="3" ry="5" fill={palette.ink} />
      <ellipse cx="108" cy="126" rx="3" ry="5" fill={palette.ink} />
    </>
  );
}

/**
 * A bird's beak instead of nose and mouth. Closed it is one triangle;
 * open, the two halves part for the food. Drawn as paint (`fill`) and as ink (`none`).
 */
function Beak({ isOpen, fill }: { isOpen: boolean; fill: string }) {
  if (!isOpen) {
    return <path d="M82 118 Q100 112 118 118 L100 142 Z" fill={fill} />;
  }
  return (
    <>
      <path d="M82 112 Q100 106 118 112 L100 128 Z" fill={fill} />
      <path d="M86 140 L114 140 L100 158 Z" fill={fill} />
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
