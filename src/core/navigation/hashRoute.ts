import { useEffect, useState } from 'react';

/*
 * A minimal router based on the URL hash, e.g. `#/games/math`.
 * Hash routing also works when the app is opened from a file (Electron),
 * where normal URL paths would point to files on disk.
 */

export const routes = {
  home: '/',
  game: (gameId: string) => `/games/${gameId}`,
};

export function navigateTo(path: string): void {
  window.location.hash = path;
}

/** Returns the id from a game route (`/games/math` → `math`), or null for any other route. */
export function parseGameId(path: string): string | null {
  const match = /^\/games\/([\w-]+)$/.exec(path);
  return match ? match[1] : null;
}

/** The current route path. Re-renders the component whenever it changes. */
export function useCurrentPath(): string {
  const [path, setPath] = useState(readPathFromHash);

  useEffect(() => {
    const updatePath = () => setPath(readPathFromHash());
    window.addEventListener('hashchange', updatePath);
    return () => window.removeEventListener('hashchange', updatePath);
  }, []);

  return path;
}

function readPathFromHash(): string {
  return window.location.hash.replace(/^#/, '') || routes.home;
}
