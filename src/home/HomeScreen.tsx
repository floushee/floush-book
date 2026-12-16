import { appTexts } from '../core/i18n/appTexts';
import { useTranslation } from '../core/i18n/locale';
import { navigateTo, routes } from '../core/navigation/hashRoute';
import { InkFrame } from '../core/paint/InkFrame';
import { PaintBlob } from '../core/paint/PaintBlob';
import { palette } from '../core/paint/palette';
import type { GameDefinition } from '../games/GameDefinition';
import { games } from '../games/registry';
import { HomeScenery } from './HomeScenery';
import { MusicToggle } from './MusicToggle';
import './HomeScreen.css';

/** The start page: one big painted card per game. */
export function HomeScreen() {
  const texts = useTranslation(appTexts);

  return (
    <div className="home">
      <HomeScenery />
      <MusicToggle />

      <div className="home__title-area">
        <BrushStroke />
        <h1 className="home__title">{texts.appTitle}</h1>
      </div>

      <nav className="home__games">
        {games.map((game, index) => (
          <GameCard key={game.id} game={game} blobVariant={index} />
        ))}
      </nav>
    </div>
  );
}

function GameCard({ game, blobVariant }: { game: GameDefinition; blobVariant: number }) {
  const title = useTranslation(game.title);
  const { Icon } = game;

  function openGame() {
    navigateTo(routes.game(game.id));
  }

  return (
    <button className="game-card painted" onClick={openGame}>
      <span className="game-card__picture">
        <PaintBlob color={game.lightColor} edgeColor={game.color} variant={blobVariant} />
        <Icon size={100} />
      </span>
      <span className="game-card__title">{title}</span>
      {/* The card's outline. The radius matches .game-card's border-radius. */}
      <InkFrame radius={28} seed={blobVariant + 1} />
    </button>
  );
}

/** A mustard brush stroke under the title. */
function BrushStroke() {
  return (
    <svg className="home__brush-stroke" viewBox="0 0 420 40" aria-hidden="true">
      <path
        d="M14 26 C120 10 270 32 406 16"
        fill="none"
        stroke={palette.mustard}
        strokeWidth={16}
        strokeLinecap="round"
        opacity={0.65}
        filter="url(#paint-wash)"
      />
    </svg>
  );
}
