/*
 * Plain canvas helpers without React.
 * All coordinates are in CSS pixels; the canvas itself is scaled for sharp lines
 * on high-resolution screens (see `resizeCanvasKeepingDrawing`).
 */

import { palette } from '../../core/paint/palette';

/** The color of the empty paper. Erasing simply paints with this color. */
export const PAPER_COLOR = palette.card;

export interface Point {
  x: number;
  y: number;
}

export interface Brush {
  color: string;
  /** Line width in CSS pixels. */
  size: number;
}

export function drawDot(context: CanvasRenderingContext2D, center: Point, brush: Brush): void {
  context.fillStyle = brush.color;
  context.beginPath();
  context.arc(center.x, center.y, brush.size / 2, 0, Math.PI * 2);
  context.fill();
}

export function drawLine(context: CanvasRenderingContext2D, from: Point, to: Point, brush: Brush): void {
  context.strokeStyle = brush.color;
  context.lineWidth = brush.size;
  context.lineCap = 'round';
  context.beginPath();
  context.moveTo(from.x, from.y);
  context.lineTo(to.x, to.y);
  context.stroke();
}

/** Paints the whole canvas with the paper color. */
export function clearCanvas(canvas: HTMLCanvasElement): void {
  const context = canvas.getContext('2d')!;
  context.save();
  context.setTransform(1, 0, 0, 1, 0, 0);
  context.fillStyle = PAPER_COLOR;
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.restore();
}

/**
 * Matches the canvas's pixel size to its size on screen.
 * Changing a canvas's size erases it, so the old drawing is copied over.
 */
export function resizeCanvasKeepingDrawing(canvas: HTMLCanvasElement): void {
  const pixelRatio = window.devicePixelRatio || 1;
  const { width, height } = canvas.getBoundingClientRect();
  const newWidth = Math.round(width * pixelRatio);
  const newHeight = Math.round(height * pixelRatio);
  if (newWidth === canvas.width && newHeight === canvas.height) return;

  const oldDrawing = copyCanvas(canvas);

  canvas.width = newWidth;
  canvas.height = newHeight;
  clearCanvas(canvas);

  const context = canvas.getContext('2d')!;
  context.drawImage(oldDrawing, 0, 0);
  // From now on, draw in CSS pixels.
  context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
}

function copyCanvas(canvas: HTMLCanvasElement): HTMLCanvasElement {
  const copy = document.createElement('canvas');
  copy.width = canvas.width;
  copy.height = canvas.height;
  copy.getContext('2d')!.drawImage(canvas, 0, 0);
  return copy;
}
