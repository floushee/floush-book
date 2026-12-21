# Floush Book

Learning games for young children who cannot read yet. Everything works with
pictures, colors, counting dots, stars and sounds. Text is only there for
parents and screen readers.

```sh
npm install
npm run dev        # development server
npm run build      # type-check + production build into dist/
npm run app        # build, then open it as a full-screen desktop app (Electron)
npm run app:dev    # desktop app on the dev server, in a normal window with DevTools
```

## Project structure

```
electron/main.js          The desktop app window (kiosk mode)
src/
  App.tsx                 Shows the home screen or the game in the URL (#/games/<id>)
  home/                   Home screen with one tile per game
  games/
    GameDefinition.ts     What a game must provide (id, icon, color, title, component)
    registry.ts           The list of all games
    math/ typing/ drawing/ piano/ memory/ feeding/
  core/                   Shared building blocks, no game-specific code
    paint/                The painted picture-book look (see "Design" below)
    icons/                Shared painted icons (home, star)
    audio/sound.ts        Sound engine, all synthesized; MASTER_VOLUME sets the loudness
    audio/gameSounds.ts   The shared quiet, gentle sounds (tap, star, mistake, pages, ...)
    i18n/                 Languages, translation tables, keyboard layouts
    navigation/           Tiny hash-based router
    rewards/              Stars and the celebration after a full round
    components/GameShell  Header with back button around every game
    hooks/                useWindowEvent, useDrag (pointer drag and drop)
```

## Design

Everything looks hand-painted, like a picture book. It is made with SVG
filters only, so there are no image files:

- `core/paint/palette.ts` holds all colors. CSS gets them as `--color-*` variables.
- `core/paint/PaintFilters.tsx` defines the filters: `paint-ink` (wobbly outlines),
  `paint-wash` (watercolor fills), `paint-picture` (for emoji) and `paint-paper` (paper grain).
- Give any element the CSS class `painted` to paint it: a watercolor fill plus an
  ink outline that follow its `border-radius`. Adjust it with `--paint-fill`,
  `--ink-color`, `--ink-width`, `--ink-style` and `--paint-shadow` (see `paint.css`).
- Draw icons with `PaintedIcon`: give it the watercolor shapes (`paint`) and the
  ink outlines (`ink`). See `games/math/MathIcon.tsx`.

The font is Gaegu, a bold pencil hand-writing, in `src/assets/fonts/`. Gaegu
has no umlauts, so Itim, a similar font, fills in Ä, Ö, Ü and ß. Both use the
SIL Open Font License; the license texts are next to the font files.

## Adding a game

1. Create `src/games/<name>/` with a component (default export), a painted icon
   and an `index.ts` that exports a `GameDefinition` (see `games/math/index.ts`).
2. Add it to the list in `src/games/registry.ts`.

## Adding a language

1. Extend `Locale` in `src/core/i18n/locale.ts`, e.g. `'de' | 'en'`.
2. Run `npm run typecheck`: it lists every translation table that is still
   missing the new language. Fill them in.
3. Pass the locale to `<LocaleProvider>` in `App.tsx` (for example from a settings screen).

## Desktop app

`electron/main.js` opens `dist/index.html` in a kiosk window, so children cannot
reach other tabs, websites or the desktop: it is full screen without a window
frame, Escape and F11 do not leave it, and there is no menu (so no reload, zoom
or DevTools shortcuts). Links and new windows are blocked. Parents close it with
Ctrl+Shift+Q (Cmd+Shift+Q on macOS).

The build uses relative paths (`base: './'`) and hash routing, which is why
`dist/` works when loaded from disk.

The app itself blocks the right-click menu (`App.tsx`) and uses painted cursors
from `src/assets/cursors/` (set as `--cursor-*` variables in `styles/global.css`),
in the browser as well.

## Publishing

Every push to `main` builds the app and publishes it on GitHub Pages
(`.github/workflows/pages.yml`): https://floushee.github.io/floush-book/

Dependabot (`.github/dependabot.yml`) opens weekly pull requests for npm
packages and GitHub Actions, plus security fixes as soon as they are needed.
