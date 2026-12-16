import { useCallback, useEffect, useRef, type PointerEvent } from 'react';
import { clearCanvas, drawDot, drawLine, resizeCanvasKeepingDrawing, type Brush, type Point } from './canvasDrawing';

/**
 * Makes a canvas drawable with mouse, pen or fingers (several fingers at once, too).
 *
 * Usage: `<canvas ref={canvasRef} {...pointerHandlers} />`
 */
export function useDrawingCanvas(brush: Brush) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  /** The last position of every pointer (mouse, pen, finger) that is currently drawing. */
  const lastPointByPointer = useRef(new Map<number, Point>());

  // Keep the canvas sharp and the drawing intact whenever the canvas changes size.
  useEffect(() => {
    const canvas = canvasRef.current!;
    const observer = new ResizeObserver(() => resizeCanvasKeepingDrawing(canvas));
    observer.observe(canvas);
    return () => observer.disconnect();
  }, []);

  function onPointerDown(event: PointerEvent<HTMLCanvasElement>) {
    // Keep receiving this pointer's moves even when it leaves the canvas.
    event.currentTarget.setPointerCapture(event.pointerId);

    const point = toCanvasPoint(event);
    drawDot(getContext(event), point, brush);
    lastPointByPointer.current.set(event.pointerId, point);
  }

  function onPointerMove(event: PointerEvent<HTMLCanvasElement>) {
    const lastPoint = lastPointByPointer.current.get(event.pointerId);
    if (!lastPoint) return; // This pointer is only hovering, not drawing.

    const point = toCanvasPoint(event);
    drawLine(getContext(event), lastPoint, point, brush);
    lastPointByPointer.current.set(event.pointerId, point);
  }

  function onPointerUp(event: PointerEvent<HTMLCanvasElement>) {
    lastPointByPointer.current.delete(event.pointerId);
  }

  const clear = useCallback(() => clearCanvas(canvasRef.current!), []);

  return {
    canvasRef,
    pointerHandlers: { onPointerDown, onPointerMove, onPointerUp, onPointerCancel: onPointerUp },
    clear,
  };
}

function toCanvasPoint(event: PointerEvent<HTMLCanvasElement>): Point {
  const canvasPosition = event.currentTarget.getBoundingClientRect();
  return { x: event.clientX - canvasPosition.left, y: event.clientY - canvasPosition.top };
}

function getContext(event: PointerEvent<HTMLCanvasElement>): CanvasRenderingContext2D {
  return event.currentTarget.getContext('2d')!;
}
