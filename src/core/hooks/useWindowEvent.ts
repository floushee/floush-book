import { useEffect, useLayoutEffect, useRef } from 'react';

/**
 * Listens to an event on the whole window, e.g. `useWindowEvent('keydown', handleKey)`.
 *
 * The listener is registered only once. It always calls the newest `handler`,
 * so the handler can freely use the component's current state.
 */
export function useWindowEvent<EventName extends keyof WindowEventMap>(
  eventName: EventName,
  handler: (event: WindowEventMap[EventName]) => void,
): void {
  const latestHandler = useRef(handler);

  useLayoutEffect(() => {
    latestHandler.current = handler;
  });

  useEffect(() => {
    const listener = (event: WindowEventMap[EventName]) => latestHandler.current(event);
    window.addEventListener(eventName, listener);
    return () => window.removeEventListener(eventName, listener);
  }, [eventName]);
}
