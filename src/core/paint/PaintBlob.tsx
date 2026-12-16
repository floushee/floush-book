/** Four slightly different round shapes, so neighboring blobs don't look identical. */
const BLOB_SHAPES = [
  'M86 12 C126 10 158 40 158 82 C160 124 130 158 88 158 C46 160 12 132 12 88 C10 46 44 14 86 12 Z',
  'M80 14 C122 6 160 38 156 86 C154 128 124 160 82 156 C40 154 10 124 14 82 C16 42 40 20 80 14 Z',
  'M90 10 C130 16 160 50 154 92 C150 132 118 160 78 156 C38 152 12 118 16 78 C20 40 52 6 90 10 Z',
  'M84 16 C124 12 156 44 156 84 C156 126 126 156 86 156 C44 158 14 128 14 86 C14 46 44 18 84 16 Z',
];

interface PaintBlobProps {
  color: string;
  /** Slightly darker color that collects at the edge, like real watercolor. */
  edgeColor?: string;
  /** Picks one of the blob shapes. Any whole number works. */
  variant?: number;
}

/**
 * A round splash of watercolor that fills its parent.
 * Used behind icons and pictures; the parent needs `position: relative`.
 */
export function PaintBlob({ color, edgeColor = color, variant = 0 }: PaintBlobProps) {
  return (
    <svg
      viewBox="0 0 170 170"
      aria-hidden="true"
      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
    >
      <path
        d={BLOB_SHAPES[variant % BLOB_SHAPES.length]}
        fill={color}
        stroke={edgeColor}
        strokeOpacity={0.45}
        strokeWidth={4}
        filter="url(#paint-wash)"
      />
    </svg>
  );
}
