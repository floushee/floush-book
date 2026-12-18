import { useEffect, useRef } from 'react';
import { playClosePageSound, playOpenPageSound } from './core/audio/gameSounds';
import { useBackgroundMusic, useMusicSetting } from './core/audio/musicSetting';
import { GameShell } from './core/components/GameShell';
import { useWindowEvent } from './core/hooks/useWindowEvent';
import { DEFAULT_LOCALE, LocaleProvider } from './core/i18n/locale';
import { parseGameId, useCurrentPath } from './core/navigation/hashRoute';
import { PaintFilters, PaperTexture } from './core/paint/PaintFilters';
import { findGame } from './games/registry';
import { HomeScreen } from './home/HomeScreen';

export function App() {
  const path = useCurrentPath();
  const gameId = parseGameId(path);
  const game = gameId ? findGame(gameId) : undefined;
  usePageChangeSound(path, Boolean(game));

  // The right-click menu would only confuse children (and lead them out of the app).
  useWindowEvent('contextmenu', (event) => event.preventDefault());

  const { isMusicOn } = useMusicSetting();
  useBackgroundMusic(isMusicOn && !game?.silencesBackgroundMusic);

  return (
    <LocaleProvider locale={DEFAULT_LOCALE}>
      <PaintFilters />
      {/* The key makes sure a game always starts fresh when it is opened. */}
      {game ? <GameShell key={game.id} game={game} /> : <HomeScreen />}
      <PaperTexture />
    </LocaleProvider>
  );
}

/**
 * A soft swoosh when the page changes: up when a game opens, down when going home.
 * Silent when the app starts, and it also works with the browser's back button.
 */
function usePageChangeSound(path: string, isGameOpen: boolean) {
  const previousPath = useRef(path);

  useEffect(() => {
    if (path === previousPath.current) return;
    previousPath.current = path;

    if (isGameOpen) playOpenPageSound();
    else playClosePageSound();
  }, [path, isGameOpen]);
}
