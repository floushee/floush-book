import { Suspense } from 'react';
import type { GameDefinition } from '../../games/GameDefinition';
import { appTexts } from '../i18n/appTexts';
import { useTranslation } from '../i18n/locale';
import { BackArrowIcon } from '../icons/BackArrowIcon';
import { HomeIcon } from '../icons/HomeIcon';
import { navigateTo, routes } from '../navigation/hashRoute';
import { palette } from '../paint/palette';
import './GameShell.css';

/** The frame around every game: a painted header with a home button, and the game below it. */
export function GameShell({ game }: { game: GameDefinition }) {
  const texts = useTranslation(appTexts);
  const title = useTranslation(game.title);
  const { Component: Game, Icon } = game;

  function goHome() {
    navigateTo(routes.home);
  }

  return (
    <div className="game-shell">
      <header className="game-shell__header">
        <PaintedHeaderBand color={game.color} />
        <Icon size={54} />
        <h1 className="game-shell__title">{title}</h1>
        {/* Arrow + house: "go back home". Big and yellow, so it clearly looks like a button. */}
        <button className="game-shell__back-button painted" onClick={goHome} aria-label={texts.backToHome}>
          <span className="game-shell__back-arrow">
            <BackArrowIcon size={48} />
          </span>
          <HomeIcon size={38} />
        </button>
      </header>

      <main className="game-shell__content">
        <Suspense fallback={null}>
          <Game />
        </Suspense>
      </main>
    </div>
  );
}

/** A band of watercolor across the top, with a wavy, hand-drawn lower edge. */
function PaintedHeaderBand({ color }: { color: string }) {
  return (
    <svg className="game-shell__band" viewBox="0 0 1280 120" preserveAspectRatio="none" aria-hidden="true">
      <path
        d="M-20 -30 H1300 V106 C1100 118 900 100 700 110 C480 119 260 102 -20 114 Z"
        fill={color}
        opacity={0.55}
        filter="url(#paint-wash)"
      />
      <path
        d="M-20 114 C260 102 480 119 700 110 C900 100 1100 117 1300 106"
        fill="none"
        stroke={palette.ink}
        strokeWidth={3}
        strokeLinecap="round"
        filter="url(#paint-ink)"
      />
    </svg>
  );
}
