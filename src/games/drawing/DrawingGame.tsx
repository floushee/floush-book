import { useState, type CSSProperties } from 'react';
import { playClearSound, playTapSound } from '../../core/audio/gameSounds';
import { useTranslation } from '../../core/i18n/locale';
import { PAPER_COLOR } from './canvasDrawing';
import { EraserIcon, TrashIcon } from './drawingIcons';
import { drawingTexts } from './drawingTexts';
import { useDrawingCanvas } from './useDrawingCanvas';
import './DrawingGame.css';

/** Strong but friendly colors that fit the picture-book look. */
const PAINT_COLORS = [
  '#D64F3C', // red
  '#EE9A4D', // orange
  '#F2C14E', // yellow
  '#7FB069', // green
  '#5FA8A0', // teal
  '#4F7CC0', // blue
  '#8E6BB8', // purple
  '#E88FA8', // pink
  '#8B5E3C', // brown
  '#3B3330', // black ink
];

/** Line widths in pixels: thin, medium, thick. */
const BRUSH_SIZES = [6, 16, 32];

/** Free drawing: pick a color and a brush size and paint. */
export default function DrawingGame() {
  const texts = useTranslation(drawingTexts);
  const [color, setColor] = useState(PAINT_COLORS[0]);
  const [brushSize, setBrushSize] = useState(BRUSH_SIZES[1]);
  const { canvasRef, pointerHandlers, clear } = useDrawingCanvas({ color, size: brushSize });

  const isErasing = color === PAPER_COLOR;

  return (
    <div className="drawing-game">
      <div className="drawing-colors" role="group" aria-label={texts.colors}>
        {PAINT_COLORS.map((paintColor) => (
          <button
            key={paintColor}
            className={paintColor === color ? 'color-button color-button--selected painted' : 'color-button painted'}
            style={{ '--paint-fill': paintColor } as CSSProperties}
            onClick={() => {
              setColor(paintColor);
              playTapSound();
            }}
            aria-label={texts.colors}
            aria-pressed={paintColor === color}
          />
        ))}
      </div>

      <div className="drawing-paper painted">
        <canvas ref={canvasRef} className="drawing-canvas" {...pointerHandlers} />
      </div>

      <div className="drawing-toolbar">
        {BRUSH_SIZES.map((size) => (
          <button
            key={size}
            className={size === brushSize ? 'tool-button tool-button--selected painted' : 'tool-button painted'}
            onClick={() => {
              setBrushSize(size);
              playTapSound();
            }}
            aria-label={texts.brushSize}
            aria-pressed={size === brushSize}
          >
            {/* Shows how thick the line will be, in the selected color. */}
            <span
              className="brush-preview"
              style={{ width: size, height: size, background: isErasing ? 'var(--color-ink-faded)' : color }}
            />
          </button>
        ))}

        <button
          className={isErasing ? 'tool-button tool-button--selected painted' : 'tool-button painted'}
          onClick={() => {
            setColor(PAPER_COLOR);
            playTapSound();
          }}
          aria-label={texts.eraser}
          aria-pressed={isErasing}
        >
          <EraserIcon size={44} />
        </button>

        <button className="tool-button painted" onClick={() => {
            clear();
            playClearSound();
          }} aria-label={texts.clearDrawing}>
          <TrashIcon size={44} />
        </button>
      </div>
    </div>
  );
}
