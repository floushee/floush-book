import { useState, type PointerEvent } from 'react';

/** A position on the screen in pixels, like `clientX` / `clientY`. */
export interface Point {
  x: number;
  y: number;
}

interface DragOptions<Item> {
  /** When false, nothing can be picked up (e.g. while an animation plays). */
  isEnabled: boolean;
  /** Called when an item is picked up, e.g. to play a sound. */
  onPickUp?: (item: Item) => void;
  /** Called on every move while something is dragged, with the pointer position. */
  onMove?: (pointer: Point) => void;
  /** Called when the item is let go: where the pointer is, and how far the item was moved. */
  onDrop: (item: Item, pointer: Point, offset: Point) => void;
}

interface ActiveDrag<Item> {
  item: Item;
  pointerId: number;
  /** Where the pointer was when the item was picked up. */
  start: Point;
  /** How far the item has moved since then. */
  offset: Point;
}

const NO_OFFSET: Point = { x: 0, y: 0 };

/**
 * Drag and drop with pointer events, so it works the same with a mouse,
 * a finger or a pen. One item can be dragged at a time.
 *
 * Spread `getDragHandlers(item)` on the element that can be picked up, and
 * move it by `dragOffset` while `draggedItem` is that item. Where it may be
 * dropped is up to `onDrop`; the item itself does not change place.
 */
export function useDrag<Item>({ isEnabled, onPickUp, onMove, onDrop }: DragOptions<Item>) {
  const [activeDrag, setActiveDrag] = useState<ActiveDrag<Item> | null>(null);

  function getDragHandlers(item: Item) {
    return {
      onPointerDown(event: PointerEvent<HTMLElement>) {
        if (!isEnabled || activeDrag) return;
        // Capturing sends all further events of this pointer to this element,
        // even when the pointer moves far away from it.
        event.currentTarget.setPointerCapture(event.pointerId);
        setActiveDrag({ item, pointerId: event.pointerId, start: getPointer(event), offset: NO_OFFSET });
        onPickUp?.(item);
      },

      onPointerMove(event: PointerEvent<HTMLElement>) {
        if (activeDrag?.pointerId !== event.pointerId) return;
        const pointer = getPointer(event);
        setActiveDrag({ ...activeDrag, offset: getOffset(activeDrag.start, pointer) });
        onMove?.(pointer);
      },

      onPointerUp(event: PointerEvent<HTMLElement>) {
        if (activeDrag?.pointerId !== event.pointerId) return;
        const pointer = getPointer(event);
        setActiveDrag(null);
        onDrop(activeDrag.item, pointer, getOffset(activeDrag.start, pointer));
      },

      // The browser took the pointer away (e.g. a system gesture): just let go.
      onPointerCancel(event: PointerEvent<HTMLElement>) {
        if (activeDrag?.pointerId === event.pointerId) setActiveDrag(null);
      },
    };
  }

  return {
    draggedItem: activeDrag?.item,
    dragOffset: activeDrag?.offset ?? NO_OFFSET,
    getDragHandlers,
  };
}

function getPointer(event: PointerEvent): Point {
  return { x: event.clientX, y: event.clientY };
}

function getOffset(start: Point, pointer: Point): Point {
  return { x: pointer.x - start.x, y: pointer.y - start.y };
}

/** Whether the point lies inside the element's box on the screen. */
export function isPointInside(point: Point, element: Element | null): boolean {
  if (!element) return false;
  const box = element.getBoundingClientRect();
  return point.x >= box.left && point.x <= box.right && point.y >= box.top && point.y <= box.bottom;
}
