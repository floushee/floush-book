import { useEffect, useSyncExternalStore } from 'react';
import { startBackgroundMusic, stopBackgroundMusic } from './backgroundMusic';

/*
 * Whether the background music is switched on. Parents switch it on the home
 * screen; the choice is remembered in the browser for the next visit.
 */

const STORAGE_KEY = 'floush-book.music';

let isMusicOn = readStoredSetting();
const listeners = new Set<() => void>();

/** The music setting, for any component. They all re-render when it changes. */
export function useMusicSetting() {
  const isOn = useSyncExternalStore(subscribe, () => isMusicOn);
  return { isMusicOn: isOn, toggleMusic };
}

function toggleMusic() {
  isMusicOn = !isMusicOn;
  localStorage.setItem(STORAGE_KEY, isMusicOn ? 'on' : 'off');
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function readStoredSetting(): boolean {
  // On by default; only an explicit "off" switches it off.
  return localStorage.getItem(STORAGE_KEY) !== 'off';
}

/**
 * Plays the background music while `shouldPlay` is true and the page is visible:
 * nobody wants music from a tab in the background.
 */
export function useBackgroundMusic(shouldPlay: boolean): void {
  const isPageVisible = useSyncExternalStore(subscribeToVisibility, () => document.visibilityState === 'visible');

  useEffect(() => {
    if (!shouldPlay || !isPageVisible) return;
    startBackgroundMusic();
    return () => stopBackgroundMusic();
  }, [shouldPlay, isPageVisible]);
}

function subscribeToVisibility(listener: () => void) {
  document.addEventListener('visibilitychange', listener);
  return () => document.removeEventListener('visibilitychange', listener);
}
